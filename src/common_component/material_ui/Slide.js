import Taro from '@tarojs/taro'
import Transition, { screenDuration } from './Transition'

let slideId = 0

function viewportRect() {
    const { windowWidth, windowHeight } = Taro.getSystemInfoSync()
    return { left: 0, top: 0, right: windowWidth, bottom: windowHeight }
}

function hiddenTransform(direction, rect, containerRect) {
    const bounds = containerRect || viewportRect()
    // A custom child may not forward className. Fall back to crossing the entire boundary.
    const child = rect || bounds
    switch (direction) {
        case 'left': return `translateX(${bounds.right - child.left}px)`
        case 'right': return `translateX(${bounds.left - child.right}px)`
        case 'up': return `translateY(${bounds.bottom - child.top}px)`
        default: return `translateY(${bounds.top - child.bottom}px)`
    }
}

function measure(selector, container, callback) {
    const node = typeof container === 'function' ? container() : container
    if (process.env.TARO_ENV === 'h5') {
        const child = document.querySelector(selector)
        callback(child && child.getBoundingClientRect(), node && node.getBoundingClientRect())
        return
    }

    // Read both rectangles in the same viewport coordinate system, in one round trip.
    const query = Taro.createSelectorQuery()
    query.select(selector).boundingClientRect()
    const id = node && (node.uid || node.id)
    if (id) query.select(`#${id}`).boundingClientRect()
    query.exec(([rect, containerRect]) => callback(rect, containerRect))
}

export default class Slide extends Transition {
    static defaultProps = { ...Transition.defaultProps, direction: 'down', timeout: screenDuration }

    selectorClass = `mui-slide-${++slideId}`

    getChildProps() {
        return { className: `${this.props.children.props.className || ''} ${this.selectorClass}` }
    }

    // Commit the offscreen position before enabling the transition.
    startAfterLayout(selector, id, animate) {
        if (id !== this.transitionId) return
        if (process.env.TARO_ENV === 'h5') {
            const node = document.querySelector(selector)
            if (node) node.getBoundingClientRect()
            animate()
            return
        }
        Taro.nextTick(() => {
            if (id !== this.transitionId) return
            Taro.createSelectorQuery().select(selector).boundingClientRect(animate).exec()
        })
    }

    prepareTransition(entering, id, animate) {
        // Reuse the endpoint on reversal so we never measure a partially translated child.
        if (this.state.phase !== (entering ? 'exited' : 'entered')) {
            super.prepareTransition(entering, id, animate)
            return
        }

        // Wait for parent refs and the mini-program view layer to be ready.
        Taro.nextTick(() => {
            if (id !== this.transitionId) return
            const selector = `.${this.selectorClass}`
            measure(selector, this.props.container, (rect, containerRect) => {
                if (id !== this.transitionId) return
                const offset = hiddenTransform(this.props.direction, rect, containerRect)
                if (entering) {
                    this.setState({ phase: 'preparing', offset }, () => this.startAfterLayout(selector, id, animate))
                } else {
                    this.setState({ offset }, animate)
                }
            })
        })
    }

    getTransitionStyle(visible, timeout, phase) {
        const moving = phase === 'entering' || phase === 'exiting'
        const easing = visible ? 'cubic-bezier(0, 0, 0.2, 1)' : 'cubic-bezier(0.4, 0, 0.6, 1)'
        return {
            transform: visible || phase === 'exited' ? 'none' : this.state.offset,
            transition: moving ? `transform ${timeout}ms ${easing}` : 'none',
        }
    }
}
