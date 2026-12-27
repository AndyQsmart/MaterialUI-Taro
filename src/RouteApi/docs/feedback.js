import { prop, children, flag, appearance, onClick, fullWidth, open, onClose, duration, paperProps, transitionProps } from './common'

const fade = prop('TransitionComponent', 'ReactComponent', '切换显示状态时使用的过渡组件。', 'Fade')
const dimension = name => prop(name, 'number | string', '数字按 rpx 处理，也可使用带单位的字符串。')

export default {
    Backdrop: {
        props: [
            open, children('遮罩上的内容，例如 CircularProgress。'),
            flag('invisible', '背景透明，仍可接收点击。'), onClick, fade, duration, ...appearance,
        ],
    },
    Dialog: {
        props: [
            open, children('对话框标题、正文和底部操作。'), onClose,
            flag('disableBackdropClick', '点击背景时不请求关闭。'),
            flag('fullScreen', '全屏显示。请与 fullWidth 分开使用。'), fullWidth,
            prop('scroll', "'paper' | 'body'", '长内容在面板内或外层容器滚动。', "'paper'"),
            prop('PaperComponent', 'ReactComponent', '承载内容的面板组件。', 'Paper'),
            paperProps, fade, duration, transitionProps, ...appearance,
        ],
        note: '其余属性传给 Modal。确认和取消按钮需要自行更新 open。',
    },
    CircularProgress: {
        description: '用旋转圆弧表示等待，或用圆弧长度显示任务的完成百分比。',
        props: [
            prop('variant', "'indeterminate' | 'determinate' | 'static'", 'indeterminate 持续旋转，另外两种模式按 value 绘制圆弧。', "'indeterminate'"),
            prop('value', 'number', '完成百分比，限制在 0 到 100 之间。', '0'),
            prop('color', "'primary' | 'secondary' | 'inherit'", '圆环颜色，inherit 继承文字颜色。', "'primary'"),
            prop('size', 'number | string', '外径。数字按 rpx 处理，也可以传入带单位的尺寸。', '80'),
            prop('thickness', 'number', '基于直径 44 的描边粗细，范围为 0 到 22。', '3.6'),
            flag('disableShrink', '旋转时保持圆弧长度不变。'), ...appearance,
        ],
    },
    Skeleton: {
        props: [
            flag('show', '为 true 时用占位形状替代子内容。没有子内容时始终显示占位形状。'),
            prop('variant', "'text' | 'rect' | 'circle'", '使用文本、矩形或圆形占位。', "'text'"),
            dimension('width'), dimension('height'), children('加载完成后要显示的实际内容。'),
            prop('className', 'string', '占位元素的附加样式类。'),
        ],
    },
}
