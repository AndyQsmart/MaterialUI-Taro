import React, { PureComponent } from 'react'
import Taro from '@tarojs/taro'

export const screenDuration = { enter: 225, exit: 195 }

// Fade, Grow, Slide and Zoom share the same mount, interruption and exit lifecycle.
export default class Transition extends PureComponent {
    static defaultProps = { in: false, timeout: 225 }

    state = { phase: this.props.in && !this.props.appear ? 'entered' : 'exited' }
    transitionId = 0

    componentDidMount() {
        if (this.props.in && this.props.appear) this.startTransition(true)
    }

    componentDidUpdate(prevProps) {
        if (!!prevProps.in !== !!this.props.in) this.startTransition(!!this.props.in)
    }

    componentWillUnmount() {
        this.transitionId++
        clearTimeout(this.timer)
    }

    getTimeout(entering) {
        const { timeout } = this.props
        if (typeof timeout === 'number') return timeout
        const key = entering ? 'enter' : 'exit'
        return timeout && timeout[key] != null ? timeout[key] : screenDuration[key]
    }

    startTransition(entering) {
        const id = ++this.transitionId
        clearTimeout(this.timer)
        const { onEnter, onExit } = this.props
        const onStart = entering ? onEnter : onExit
        if (onStart) onStart()

        const endPhase = entering ? 'entered' : 'exited'
        const finish = () => {
            if (id !== this.transitionId) return
            const onEnd = entering ? this.props.onEntered : this.props.onExited
            if (onEnd) onEnd()
        }
        // A reversal before the first frame (e.g. during measurement) is already at its target.
        if (this.state.phase === endPhase) {
            finish()
            return
        }

        const animate = () => {
            if (id !== this.transitionId) return
            this.setState({ phase: entering ? 'entering' : 'exiting' }, () => {
                if (id !== this.transitionId) return
                this.timer = setTimeout(() => {
                    this.setState({ phase: endPhase }, finish)
                }, this.getTimeout(entering) + 10)
            })
        }

        this.prepareTransition(entering, id, animate)
    }

    prepareTransition(entering, id, animate) {
        // Commit the initial hidden style before starting an entrance on first mount.
        if (entering) Taro.nextTick(animate)
        else animate()
    }

    getChildProps() {
        return {}
    }

    render() {
        const { children } = this.props
        const { phase } = this.state
        if (!React.isValidElement(children)) {
            console.error('Need a single child')
            return null
        }

        const visible = phase === 'entering' || phase === 'entered'
        return React.cloneElement(children, {
            ...this.getChildProps(),
            style: {
                visibility: visible || phase === 'exiting' ? 'visible' : 'hidden',
                ...this.getTransitionStyle(visible, this.getTimeout(visible), phase),
                ...children.props.style,
            },
        })
    }
}
