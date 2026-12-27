import React, { PureComponent } from 'react'
import { View } from '@tarojs/components'
import styles from './CircularProgress.module.less'

const DIAMETER = 44
const FIXED_DASH = 80

class CircularProgress extends PureComponent {
    static defaultProps = {
        className: '',
        color: 'primary',
        size: 80,
        thickness: 3.6,
        variant: 'indeterminate',
        value: 0,
        disableShrink: false,
    }

    render() {
        const { className, style, size, color, thickness, variant, value, disableShrink, ...other } = this.props
        const determinate = variant === 'determinate' || variant === 'static'
        const progress = Math.max(0, Math.min(100, value))
        const stroke = Math.max(0, Math.min(DIAMETER / 2, thickness))
        const dimension = typeof size === 'number' ? `${size}rpx` : size
        const classes = [styles.root, className]
        if (color !== 'inherit') classes.push(color === 'secondary' ? styles.secondary : styles.primary)
        const shrinking = !determinate && !disableShrink
        if (!determinate) classes.push(styles.spin)
        if (shrinking) classes.push(styles.shrink)

        // The two mirrored halves meet at the arc midpoint. A fixed dash is
        // measured along the stroke's centre line in the original 44-unit viewBox.
        const circumference = Math.PI * (DIAMETER - stroke)
        const fraction = determinate ? progress / 100 : Math.min(1, FIXED_DASH / circumference)
        const halfAngle = 180 * fraction
        const arcStyle = shrinking ? undefined : {
            transform: `rotate(${halfAngle + (determinate ? 0 : 90)}deg)`,
            backgroundImage: fraction === 0 ? 'none' : undefined,
        }
        const halfStyle = shrinking ? undefined : { transform: `rotate(${halfAngle}deg)` }

        return (
            <View
                role='progressbar'
                aria-valuenow={determinate ? Math.round(progress) : undefined}
                {...other}
                className={classes.filter(Boolean).join(' ')}
                style={{
                    width: dimension,
                    height: dimension,
                    visibility: stroke === 0 ? 'hidden' : undefined,
                    '--inner-radius': `${100 * (1 - 2 * stroke / DIAMETER)}%`,
                    ...style,
                }}
            >
                <View className={styles.arc} style={arcStyle}>
                    <View className={styles.half}>
                        <View className={styles.stroke} style={halfStyle} />
                    </View>
                    <View className={`${styles.half} ${styles.mirror}`}>
                        <View className={styles.stroke} style={halfStyle} />
                    </View>
                </View>
            </View>
        )
    }
}

export default CircularProgress
