import { prop, children, flag, appearance, open, onClose, duration, slideDuration, paperProps, transitionProps } from './common'

const origin = "{ vertical: 'top', horizontal: 'left' }"
export const positioning = [
    prop('anchorEl', 'TaroNode | () => TaroNode', '锚点节点或返回节点的函数，例如 () => anchorRef.current。', 'null'),
    prop('anchorOrigin', '{ vertical, horizontal }', '锚点上的对齐点。纵向可选 top、center、bottom，横向可选 left、center、right，也可用像素数。', origin),
    prop('transformOrigin', '{ vertical, horizontal }', '浮层自身与锚点对齐的位置，取值同 anchorOrigin。', origin),
    prop('anchorReference', "'anchorEl' | 'anchorPosition' | 'none'", '使用元素、窗口坐标或自行定位。', "'anchorEl'"),
    prop('anchorPosition', '{ top: number, left: number }', '选择 anchorPosition 时提供相对于窗口的像素坐标。', 'null'),
    prop('marginThreshold', 'number', '面板距窗口边缘的最小像素数。', '16'),
    prop('elevation', 'number', '面板阴影等级。', '8'),
    paperProps, prop('TransitionComponent', 'ReactComponent', '控制面板的进入与退出。', 'Grow'),
    duration, transitionProps,
]

const disablePortal = flag('disablePortal', '在当前组件树的位置渲染，不移到页面根节点。')
const entering = flag('in', '设为 true 时进入，设为 false 时退出。')
const timeout = prop('timeout', 'number', '过渡时长，单位为毫秒。', '225')
const callbacks = [
    prop('onEnter', '() => void', '进入开始时调用。'),
    prop('onEntered', '() => void', '进入完成时调用。'),
    prop('onExit', '() => void', '退出开始时调用。'),
]
const transitionPropsFor = timing => [
    prop('children', 'ReactElement', '一个能接收 style 的元素。子元素的同名样式会覆盖动画样式。'),
    entering, timing, flag('appear', '首次挂载且 in 为 true 时也播放进入动画。'),
    ...callbacks, prop('onExited', '() => void', '退出完成后调用。'),
]
const transition = transitionPropsFor(timeout)

export default {
    Modal: {
        props: [
            open, children('浮层内容。使用带 in 属性的过渡组件时，Modal 会等待 onExited 再卸载内容。'),
            onClose, prop('onBackdropClick', '() => void', '点击遮罩时在 onClose 之前调用。'),
            flag('disableBackdropClick', '不触发遮罩点击和关闭回调。'),
            flag('hideBackdrop', '将遮罩设为透明。需要忽略遮罩点击时同时开启 disableBackdropClick。'),
            flag('keepMounted', '关闭后仍保留子元素及其内部状态。'), disablePortal,
            prop('BackdropComponent', 'ReactComponent', '替换默认遮罩组件。', 'Backdrop'),
            prop('BackdropProps', 'object', '传给遮罩的属性。', '{}'), ...appearance,
        ],
    },
    Portal: {
        description: '将子元素挂载到当前页面根节点或指定节点，常用于弹窗和遮罩。',
        props: [
            children('需要移到目标节点的内容。'),
            prop('container', 'TaroNode | () => TaroNode', '指定挂载节点或返回节点的函数。默认使用页面根节点。', 'null'),
            disablePortal,
        ],
    },
    Popover: {
        props: [
            prop('open', 'boolean', '控制浮层显示。打开后会测量锚点与面板的位置。', 'null'),
            children('面板内的内容。'), onClose, ...positioning, ...appearance,
        ],
        note: '其余属性传给 Modal。默认遮罩透明，点击外部时通过 onClose 请求关闭。',
    },
    Fade: { description: '通过改变透明度淡入和淡出子元素。', props: transition },
    Grow: { description: '同时改变缩放比例和透明度，常用于弹出菜单。', props: transition },
    Zoom: { description: '在零尺寸和原始尺寸之间缩放子元素。', props: transition },
    Slide: {
        description: '根据子元素与容器边界的位置计算滑动距离。自定义子组件需将 className 和 style 传给根节点。',
        props: [
            prop('direction', "'down' | 'up' | 'left' | 'right'", '进入时的移动方向。例如 up 表示从下方向上滑入。', "'down'"),
            prop('container', 'TaroNode | () => TaroNode', '指定滑动边界，例如 () => containerRef.current。省略或返回空值时使用可视窗口。局部容器可设置 overflow: hidden 裁剪越界内容。', 'null'),
            ...transitionPropsFor(slideDuration('timeout')),
        ],
    },
    Collapse: {
        description: '测量内容高度，在折叠高度和自然高度之间切换。',
        props: [
            children('要收起或展开的内容。'), entering, timeout,
            prop('collapsedSize', 'number | string', '折叠时保留的高度，例如 48rpx。', '0'),
            ...callbacks, prop('onExited', '() => void', '收起动画完成后调用。'), ...appearance,
        ],
    },
}
