import React, { PureComponent } from 'react'
import styles from './Collapse.module.less'
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components'

class Collapse extends PureComponent {
    static defaultProps = {
        className: '',
        in: false,
        timeout: 225,
        collapsedSize: 0,
    }

    state = { height: this.props.in ? 'auto' : this.props.collapsedSize }
    rootRef = React.createRef()
    wrapRef = React.createRef()
    transitionId = 0

    componentDidUpdate(prevProps) {
        if (!!prevProps.in === !!this.props.in) return

        const id = ++this.transitionId
        clearTimeout(this.timer)
        const { in: entering, onEnter, onExit, collapsedSize } = this.props
        const onStart = entering ? onEnter : onExit
        if (onStart) onStart()

        if (entering) {
            this.measure(this.wrapRef, id, height => this.animate(id, height, true))
        } else if (this.state.height !== 'auto') {
            // 展开途中直接反向过渡，保留当前动画进度。
            this.animate(id, collapsedSize, false)
        } else {
            this.measure(this.rootRef, id, height => {
                this.setState({ height }, () => {
                    // 读取布局，确保视图层已应用固定高度，避免 auto 直接跳到折叠高度。
                    this.measure(this.rootRef, id, () => this.animate(id, collapsedSize, false))
                })
            })
        }
    }

    componentWillUnmount() {
        this.transitionId++
        clearTimeout(this.timer)
    }

    measure(ref, id, callback) {
        Taro.nextTick(() => {
            const node = ref.current
            if (id !== this.transitionId || !node) return
            const onMeasure = rect => {
                if (id === this.transitionId) callback(rect ? rect.height : 0)
            }
            if (process.env.TARO_ENV === 'h5') {
                onMeasure(node.getBoundingClientRect())
            } else {
                Taro.createSelectorQuery().select(`#${node.uid}`).boundingClientRect(onMeasure).exec()
            }
        })
    }

    animate(id, height, entering) {
        const { timeout } = this.props
        this.setState({ height }, () => {
            Taro.nextTick(() => {
                if (id !== this.transitionId) return
                this.timer = setTimeout(() => {
                    if (id !== this.transitionId) return
                    if (entering) {
                        this.setState({ height: 'auto' }, () => {
                            if (id === this.transitionId && this.props.onEntered) this.props.onEntered()
                        })
                    } else if (this.props.onExited) {
                        this.props.onExited()
                    }
                }, timeout + 10)
            })
        })
    }

    render() {
        const { className, style, children, timeout } = this.props

        return (
            <View
                ref={this.rootRef}
                className={`${styles.root} ${className}`}
                style={{
                    ...style,
                    transition: `height ${timeout}ms cubic-bezier(0.4, 0, 0.2, 1) 0ms`,
                    height: this.state.height,
                }}
            >
                <View ref={this.wrapRef}>
                    {children}
                </View>
            </View>
        )
    }
}

export default Collapse
