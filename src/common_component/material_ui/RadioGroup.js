import React, { PureComponent } from 'react';
import styles from './RadioGroup.module.less'
import { View } from '@tarojs/components';

// 网页版原版
class RadioGroup extends PureComponent {
    static defaultProps = {
        className: '',
        value: '',
        row: false,
    }

    constructor() {
        super(...arguments)

        this.onChange = this.onChange.bind(this)
    }

    onChange(e) {
        const { onChange } = this.props
        if (onChange) {
            onChange({
                target: {
                    value: e.detail.value,
                },
                detail: {
                    value: e.detail.value,
                }
            })
        }
    }

    render() {
        const { className, style, value, row, children, onChange } = this.props

        const items = React.Children.map(children, (child)=>{
            if (!React.isValidElement(child)) return child
            return React.cloneElement(child, {
                checked: (value === 0 || Boolean(value)) && child.props.value === value,
                onChange: this.onChange,
            })
        })

        return (
            <View className={`${styles.root} ${row ? styles.row : ''} ${className}`} style={style} onClick={this.onCheck} >
                {items}
            </View>
        )
    }
}

export default RadioGroup;
