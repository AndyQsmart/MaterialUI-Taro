import React, { PureComponent } from 'react';
import styles from './Drawer.module.less'
import { View } from '@tarojs/components'
import Modal from './Modal';
import Paper from './Paper';
import Slide from './Slide';
import { screenDuration } from './Transition'

const oppositeDirection = {
    left: 'right',
    right: 'left',
    top: 'down',
    bottom: 'up',
};

// 网页版原版
class Drawer extends PureComponent {
    static defaultProps = {
        className: '',
        open: false,
        anchor: 'left', // 'bottom' 'left' 'right' 'top'
        elevation: 16,
        hideBackdrop: false,
        ModalProps: {},
        PaperProps: {},
        SlideProps: {},
        TransitionComponent: Slide,
        variant: 'temporary', // 'permanent' 'persistent' 'temporary'
    }

    render() {
        const {
            className, style, children,
            open, anchor, variant, elevation,
            hideBackdrop, ModalProps,
            PaperProps, SlideProps,
            TransitionComponent, transitionDuration = TransitionComponent === Slide ? screenDuration : 225,
            onClose,
            ...others
        } = this.props

        const paperClasses = [
            styles.paper,
            styles['paperAnchor_' + anchor],
            variant !== 'temporary' && styles['paperAnchorDocked_' + anchor],
            PaperProps.className,
        ]

        const drawer = (
            <Paper
                elevation={variant === 'temporary' ? elevation : 0}
                square
                {...PaperProps}
                className={paperClasses.filter(Boolean).join(' ')}
            >
                {children}
            </Paper>
        )

        if (variant === 'permanent') {
            return (
                <View
                    className={`${styles.docked} ${className}`}
                    style={style}
                    {...others}
                >
                    {drawer}
                </View>
            );
        }

        const slidingDrawer = (
            <TransitionComponent
                in={open}
                direction={oppositeDirection[anchor]}
                timeout={transitionDuration}
                {...SlideProps}
            >
              {drawer}
            </TransitionComponent>
        );

        if (variant === 'persistent') {
            return (
                <View
                    className={`${styles.docked} ${className}`}
                    style={style}
                    {...others}
                >
                    {slidingDrawer}
                </View>
            );
        }

        // variant === temporary
        return (
            <Modal
                BackdropProps={{ transitionDuration }}
                className={`${styles.root} ${styles.modal} ${className}`}
                open={open}
                style={style}
                onClose={onClose}
                hideBackdrop={hideBackdrop}
                {...others}
                {...ModalProps}
            >
                {slidingDrawer}
            </Modal>
        );
    }
}

export default Drawer;
