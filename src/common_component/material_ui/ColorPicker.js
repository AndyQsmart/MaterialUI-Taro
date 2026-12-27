import React, { PureComponent } from 'react'
import styles from './ColorPicker.module.css'
import { Input, View, Slider } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Button from './Button'
import Drawer from './Drawer'

const hexPattern = /^#?([0-9a-f]{6})$/i

function parseColor(value) {
    const hex = hexPattern.exec(value)
    if (hex) {
        const [r, g, b] = hex[1].match(/../g).map(channel => parseInt(channel, 16))
        return { r, g, b }
    }

    const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(value)
    if (rgb) {
        const [r, g, b] = rgb.slice(1).map(Number)
        if (Math.max(r, g, b) <= 255) return { r, g, b }
    }
    return { r: 0, g: 0, b: 0 }
}

function toHex({ r, g, b }) {
    return '#' + [r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('')
}

export default class ColorPicker extends PureComponent {
    pickerRef = React.createRef()
    state = this.initialColor()

    initialColor() {
        const rgb = parseColor(this.props.value)
        return { rgb, hsv: this.rgb2hsv(rgb), input: toHex(rgb) }
    }

    componentDidUpdate(prevProps) {
        if (this.props.value !== prevProps.value || (this.props.open && !prevProps.open)) {
            this.resetColor()
        }
    }

    resetColor = () => {
        this.setState(this.initialColor())
    }

    confirmColor = () => {
        const { onChange, onClose } = this.props
        const { input, rgb } = this.state
        if (!hexPattern.test(input)) return
        if (onChange) onChange(toHex(rgb))
        if (onClose) onClose()
    }

    handleInputColor = e => {
        const input = e.detail.value
        if (!hexPattern.test(input)) {
            this.setState({ input })
            return
        }
        const rgb = parseColor(input)
        this.setState({ input, rgb, hsv: this.rgb2hsv(rgb) })
    }

    updateColor(hsv) {
        const rgb = this.hsv2rgb(hsv.h, hsv.s, hsv.v)
        this.setState({ hsv, rgb, input: toHex(rgb) })
    }

    changeHue = e => {
        this.updateColor({ ...this.state.hsv, h: e.detail.value })
    }

    onTouchStart = e => {
        const node = this.pickerRef.current
        if (!node || !e.touches.length) return
        e.stopPropagation()

        // Measure once per gesture and keep the latest touch while the query runs.
        const gesture = { touch: e.touches[0] }
        this.gesture = gesture
        Taro.createSelectorQuery().select(`#${node.uid}`).boundingClientRect(rect => {
            if (gesture !== this.gesture || !this.pickerRef.current || !rect || !rect.width || !rect.height) return
            gesture.rect = rect
            this.pickColor(gesture)
        }).exec()
    }

    onTouchMove = e => {
        if (!this.gesture || !e.touches.length) return
        e.stopPropagation()
        this.gesture.touch = e.touches[0]
        if (this.gesture.rect) this.pickColor(this.gesture)
    }

    pickColor({ touch, rect }) {
        const x = (touch.clientX - rect.left) / rect.width
        const y = (touch.clientY - rect.top) / rect.height
        this.updateColor({
            h: this.state.hsv.h,
            s: Math.max(0, Math.min(1, x)) * 100,
            v: Math.max(0, Math.min(1, 1 - y)) * 100,
        })
    }

    hsv2rgb(h, s, v) {
        let hsv_h = h / 360;
        let hsv_s = s / 100;
        let hsv_v = v / 100;

        var i = Math.floor(hsv_h * 6);
        var f = hsv_h * 6 - i;
        var p = hsv_v * (1 - hsv_s);
        var q = hsv_v * (1 - f * hsv_s);
        var t = hsv_v * (1 - (1 - f) * hsv_s);

        var rgb_r = 0,
            rgb_g = 0,
            rgb_b = 0;
        switch (i % 6) {
            case 0:
                rgb_r = hsv_v;
                rgb_g = t;
                rgb_b = p;
                break;
            case 1:
                rgb_r = q;
                rgb_g = hsv_v;
                rgb_b = p;
                break;
            case 2:
                rgb_r = p;
                rgb_g = hsv_v;
                rgb_b = t;
                break;
            case 3:
                rgb_r = p;
                rgb_g = q;
                rgb_b = hsv_v;
                break;
            case 4:
                rgb_r = t;
                rgb_g = p;
                rgb_b = hsv_v;
                break;
            case 5:
                rgb_r = hsv_v, rgb_g = p, rgb_b = q;
                break;
        }

        return {
            r: Math.round(rgb_r * 255),
            g: Math.round(rgb_g * 255),
            b: Math.round(rgb_b * 255),
        }
    }

    rgb2hsv(color) {
        let R = color.r
        let G = color.g
        let B = color.b

        let hsv_red = R / 255, hsv_green = G / 255, hsv_blue = B / 255;
        let hsv_max = Math.max(hsv_red, hsv_green, hsv_blue),
            hsv_min = Math.min(hsv_red, hsv_green, hsv_blue);
        let hsv_h, hsv_s, hsv_v = hsv_max;

        let hsv_d = hsv_max - hsv_min;
        hsv_s = hsv_max == 0 ? 0 : hsv_d / hsv_max;

        if (hsv_max == hsv_min) hsv_h = 0;
        else {
            switch (hsv_max) {
                case hsv_red:
                    hsv_h = (hsv_green - hsv_blue) / hsv_d + (hsv_green < hsv_blue ? 6 : 0);
                    break;
                case hsv_green:
                    hsv_h = (hsv_blue - hsv_red) / hsv_d + 2;
                    break;
                case hsv_blue:
                    hsv_h = (hsv_red - hsv_green) / hsv_d + 4;
                    break;
            }
            hsv_h /= 6;
        }
        return {
            h: hsv_h * 360,
            s: hsv_s * 100,
            v: hsv_v * 100
        }
    }

    render() {
        const { open, value, onClose } = this.props
        const { hsv, rgb, input } = this.state
        const valid = hexPattern.test(input)
        const color = toHex(rgb)
        const hue = toHex(this.hsv2rgb(hsv.h, 100, 100))

        return (
            <Drawer anchor='bottom' open={open} onClose={onClose} PaperProps={{ className: styles.sheet }}>
                <View className={styles.container}>
                    <View className={styles.header}>
                        <View className={styles.title}>选择颜色</View>
                        <Button className={styles.reset} onClick={this.resetColor}>
                            <View className={styles.original} style={{ backgroundColor: toHex(parseColor(value)) }} />
                            还原
                        </Button>
                    </View>
                    <View
                        ref={this.pickerRef}
                        className={styles.palette}
                        style={{ backgroundColor: hue }}
                        onTouchStart={this.onTouchStart}
                        onTouchMove={this.onTouchMove}
                        catchMove
                    >
                        <View
                            className={styles.cursor}
                            style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: color }}
                        />
                    </View>
                    <View className={styles.hue}>
                        <Slider
                            className={styles.slider}
                            value={Math.round(hsv.h)}
                            max={360}
                            activeColor='transparent'
                            backgroundColor='transparent'
                            blockSize={22}
                            blockColor='#ffffff'
                            onChanging={this.changeHue}
                            onChange={this.changeHue}
                        />
                    </View>
                    <View className={styles.values}>
                        <View className={`${styles.field} ${valid ? '' : styles.invalid}`}>
                            <View className={styles.preview} style={{ backgroundColor: color }} />
                            <Input
                                className={styles.input}
                                aria-label='十六进制颜色'
                                value={input}
                                placeholder='#RRGGBB'
                                maxlength={7}
                                onInput={this.handleInputColor}
                            />
                        </View>
                        {['r', 'g', 'b'].map(channel => (
                            <View className={styles.channel} key={channel}>
                                <View className={styles.label}>{channel.toUpperCase()}</View>
                                {rgb[channel]}
                            </View>
                        ))}
                    </View>
                    <View className={styles.actions}>
                        <Button className={styles.cancel} onClick={onClose}>取消</Button>
                        <Button className={styles.confirm} variant='contained' color='primary' disableElevation
                            disabled={!valid} onClick={this.confirmColor}>
                            确定
                        </Button>
                    </View>
                </View>
            </Drawer>
        )
    }
}
