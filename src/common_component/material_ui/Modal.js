import React, { PureComponent } from 'react'
import { View } from '@tarojs/components'
import Backdrop from './Backdrop'
import Portal from './Portal'
import styles from './Modal.module.less'

function hasTransition(children) {
    return React.isValidElement(children) && Object.prototype.hasOwnProperty.call(children.props, 'in')
}

class ModalRoot extends PureComponent {
    static defaultProps = {
        className: '',
        open: false,
        BackdropComponent: Backdrop,
        BackdropProps: {},
        disableBackdropClick: false,
        hideBackdrop: false,
        keepMounted: false,
    }

    state = { exited: true }

    static getDerivedStateFromProps({ open, children }, { exited }) {
        // Popover may still be measuring its content and never start the transition.
        if (open && exited && hasTransition(children) && children.props.in) {
            return { exited: false }
        }
        return null
    }

    onBackdropClick = () => {
        const { onBackdropClick, onClose } = this.props
        if (onBackdropClick) onBackdropClick()
        if (onClose) onClose()
    }

    onExited = (...args) => {
        const { children } = this.props
        if (!hasTransition(children) || children.props.in) return

        this.setState({ exited: true })
        if (children.props.onExited) children.props.onExited(...args)
    }

    render() {
        const {
            className, style, children, open, BackdropComponent, BackdropProps,
            disableBackdropClick, hideBackdrop, keepMounted,
        } = this.props
        const transition = hasTransition(children)
        const hidden = !open && (!transition || this.state.exited)
        const mountContent = !hidden || keepMounted

        // Taro rewrites the parent's entire child list on removal. Keep the portal
        // root stable so exiting a modal never resends the page's ScrollViews.
        return (
            <View
                className={`${styles.root} ${hidden ? styles.exited : ''} ${className}`}
                style={mountContent ? style : undefined}
            >
                {mountContent && <React.Fragment>
                    <BackdropComponent
                        invisible={hideBackdrop}
                        open={open}
                        appear
                        onClick={disableBackdropClick ? null : this.onBackdropClick}
                        {...BackdropProps}
                    />
                    {transition ? React.cloneElement(children, {
                        appear: children.props.appear !== false,
                        onExited: this.onExited,
                    }) : children}
                </React.Fragment>}
            </View>
        )
    }
}

// Start the transition lifecycle only once the portal's page is ready.
export default class Modal extends PureComponent {
    render() {
        const { disablePortal = false, ...props } = this.props
        return (
            <Portal disablePortal={disablePortal}>
                <ModalRoot {...props} />
            </Portal>
        )
    }
}
