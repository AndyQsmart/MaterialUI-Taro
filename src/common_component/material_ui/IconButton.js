import React, { PureComponent } from 'react';
import { View } from '@tarojs/components';
import ButtonBase from './ButtonBase';
import styles from './IconButton.module.less'

// 网页版原版
class IconButton extends PureComponent {
    static defaultProps = {
        className: '',
        color: 'default', // 'default' 'inherit' 'primary' 'secondary'
        disabled: false,
        disableRipple: false,
        edge: false, // 'start' 'end' false
        size: 'medium' // 'small' 'medium'
    }

    render() {
        const { className, color, disabled, edge, size, children, ...other } = this.props
        const classes = [
            styles.root,
            styles['color_' + color],
            disabled && styles.disabled,
            edge && styles['edge_' + edge],
            styles['size_' + size],
            className,
        ].filter(Boolean).join(' ')

        return (
            <ButtonBase className={classes} centerRipple disabled={disabled} {...other}>
                <View className={styles.label}>{children}</View>
            </ButtonBase>
        )
    }
}

export default IconButton;
