import React, { PureComponent } from 'react';
import styles from './TouchRipple.module.less'
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components';
import Ripple from './Ripple';

const DURATION = 550
const DELAY_RIPPLE = 80

class TouchRipple extends PureComponent {
    static defaultProps = {
        className: '',
        center: false,
    }

    state = { ripples: [] }
    ripple_ref = React.createRef()
    nextKey = 0

    componentWillUnmount() {
        clearTimeout(this.startTimer)
    }

    onExitedRipple(key) {
        this.setState(({ ripples }) => ({
            ripples: ripples.filter(ripple => ripple.key !== key),
        }))
    }

    getRect(callback) {
        let item = this.ripple_ref.current
        if (item) {
            Taro.createSelectorQuery().select(`#${item.uid}`).boundingClientRect(callback).exec()
        }
    }

    start(event = {}, options = {}, callback) {
        const { pulsate = false, center = this.props.center || pulsate } = options
        const point = event.touches ? event.touches[0] : event
        const { clientX, clientY } = point || {}
        const commit = () => this.startCommit({ center, pulsate, clientX, clientY }, callback)

        // 与网页版一致，稍等片刻以区分轻点和滚动。
        if (!event.touches) return commit()
        if (this.pendingStart) return
        this.pendingStart = commit
        this.startTimer = setTimeout(() => {
            this.pendingStart = null
            commit()
        }, DELAY_RIPPLE)
    }

    startCommit({ center, pulsate, clientX, clientY }, callback) {
        const key = this.nextKey++
        // 先记录按下状态，轻点时可能在获取尺寸前就已松手。
        this.setState(({ ripples }) => ({
            ripples: [...ripples, { key, active: true }],
        }))
        this.getRect(rect => {
            if (!this.ripple_ref.current) return
            if (!rect) {
                this.onExitedRipple(key)
                return
            }
            let rippleX;
            let rippleY;
            let rippleSize;

            if (center || clientX == null || clientY == null) {
                rippleX = Math.round(rect.width / 2);
                rippleY = Math.round(rect.height / 2);
            }
            else {
                rippleX = Math.round(clientX - rect.left);
                rippleY = Math.round(clientY - rect.top);
            }

            if (center) {
                rippleSize = Math.sqrt((2 * rect.width ** 2 + rect.height ** 2) / 3);
        
                // For some reason the animation is broken on Mobile Chrome if the size if even.
                if (rippleSize % 2 === 0) {
                    rippleSize += 1;
                }
            }
            else {
                const sizeX = Math.max(Math.abs(rect.width - rippleX), rippleX) * 2 + 2;
                const sizeY = Math.max(Math.abs(rect.height - rippleY), rippleY) * 2 + 2;
                rippleSize = Math.sqrt(sizeX ** 2 + sizeY ** 2);
            }

            const props = { pulsate, rippleX, rippleY, rippleSize, onExited: () => this.onExitedRipple(key) }
            this.setState(({ ripples }) => ({
                ripples: ripples.map(ripple => ripple.key === key ? { ...ripple, props } : ripple),
            }), callback)
        })
    }

    pulsate(event={}, options={}, callback) {
        this.start(event, {
            ...options,
            pulsate: true,
        }, callback)
    }

    stop(event = {}, callback) {
        if (this.pendingStart) {
            clearTimeout(this.startTimer)
            const commit = this.pendingStart
            this.pendingStart = null
            if (event.type === 'touchend') commit()
        }
        this.setState(({ ripples }) => {
            const current = ripples.find(ripple => ripple.active)
            if (!current) return null
            return {
                ripples: ripples.map(ripple => ripple === current ? { ...ripple, active: false } : ripple),
            }
        }, callback)
    }

    render() {
        const { className, style } = this.props
        const { ripples } = this.state

        return (
            <View
                ref={this.ripple_ref}
                className={`${styles.root} ${className}`} style={style}
            >
                {ripples.map(({ key, active, props }) => props && (
                    <Ripple key={key} in={active} timeout={DURATION} {...props} />
                ))}
            </View>
        )
    }
}

export default TouchRipple;
