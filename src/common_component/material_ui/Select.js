import React, { PureComponent } from 'react'
import { View, Picker } from '@tarojs/components'
import Menu from './Menu'
import styles from './Select.module.less'

// [AI] 2026-12-27：默认保留原生选择器，两种模式共用显示样式和选项值回调。
class Select extends PureComponent {
    static defaultProps = {
        className: '',
        variant: 'standard',
        value: null,
        disabled: false,
        native: true,
    }

    constructor(props) {
        super(props)
        this.state = { anchor_el: null }
        this.showMenu = this.showMenu.bind(this)
        this.closeMenu = this.closeMenu.bind(this)
    }

    componentDidUpdate() {
        if (this.state.anchor_el && (this.props.native || this.props.disabled)) {
            this.closeMenu()
        }
    }

    showMenu(event) {
        if (!this.props.disabled) this.setState({ anchor_el: event.currentTarget })
    }

    closeMenu() {
        this.setState({ anchor_el: null })
    }

    _selectOption(option, event) {
        const { disabled, native, onChange } = this.props
        if (disabled || !option || (!native && option.props.disabled)) return
        const { value, onClick } = option.props
        if (!native) {
            this.closeMenu()
            if (onClick) onClick(event)
        }
        if (onChange) onChange({ target: { value }, detail: { value } })
    }

    render() {
        const { className, style, value, disabled, variant, children, native } = this.props
        const { anchor_el } = this.state
        const options = React.Children.toArray(children).filter(React.isValidElement)
        // 兼容旧版数字和字符串混用的选中值，回调始终返回选项的原始类型。
        const index = options.findIndex(item => item.props.value == value)
        const variant_class = variant === 'outlined' || variant === 'filled' ? variant : 'underline'
        const trigger = (
            <View className={`${styles.root} ${disabled ? styles.disabled : ''}`}
                onClick={native || disabled || !options.length ? undefined : this.showMenu}
            >
                <View className={`${styles.select_root} ${styles[variant_class]} ${disabled ? styles.disabled : ''} ${className}`}
                    style={style}
                    hoverClass={disabled ? 'none' : `${styles.select_root_focus} ${styles[variant_class + '_focus']}`}
                    hoverStayTime={1000}
                >
                    {index < 0 ? '' : options[index].props.children}
                </View>
                <View className={`${styles.icon} ${styles['icon_' + variant_class]}`} />
            </View>
        )

        if (native) {
            return (
                <Picker disabled={disabled || !options.length}
                    range={options.map(item => item.props.children)}
                    value={Math.max(0, index)}
                    onChange={event => this._selectOption(options[event.detail.value], event)}
                >
                    {trigger}
                </Picker>
            )
        }

        // 菜单和触发区平级，避免选择或关闭事件冒泡后重新打开。
        return (
            <React.Fragment>
                {trigger}
                <Menu open={!!anchor_el && !disabled} anchorEl={anchor_el} onClose={this.closeMenu}>
                    {options.map((item, i) => React.cloneElement(item, {
                        selected: i === index,
                        onClick: event => this._selectOption(item, event),
                    }))}
                </Menu>
            </React.Fragment>
        )
    }
}

export default Select
