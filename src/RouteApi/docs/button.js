import { prop, children, flag, appearance, disabled, fullWidth, onClick, sizes } from './common'

export const buttonColor = prop('color', "'default' | 'inherit' | 'primary' | 'secondary'", '按钮的主题色。', "'default'")
export const buttonVariant = "'text' | 'outlined' | 'contained'"
export const elevation = flag('disableElevation', '去掉实心样式的阴影。')
export const ripple = flag('disableRipple', '关闭波纹效果，保留点击事件。')
export const centerRipple = flag('centerRipple', '始终从按钮中心开始波纹。')

export default {
    props: [
        children('按钮文字、图标等内容。'),
        prop('variant', buttonVariant, '选择文本、描边或实心按钮。', "'text'"),
        buttonColor, sizes, disabled, fullWidth, elevation, ripple, centerRipple, onClick, ...appearance,
    ],
    note: 'Button 基于 ButtonBase。openType 等原生属性会传给内部的 Taro Button。',
}
