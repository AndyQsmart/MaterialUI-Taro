import { prop, children, flag, appearance, disabled, onClick, orientation, open, onClose, duration, slideDuration, paperProps } from './common'
import { positioning } from './utils'
import { listProps, listItemProps } from './dataDisplay'

const stepStates = [
    prop('active', 'boolean', '是否为当前步骤。'),
    prop('completed', 'boolean', '是否已完成。'),
    prop('disabled', 'boolean', '是否禁用。'),
]
const stepIcon = prop('icon', 'ReactNode', '图标或序号，默认由 Step 提供从 1 开始的序号。')
const optional = prop('optional', 'ReactNode', '显示在标题下方的补充内容。')
const error = prop('error', 'boolean', '标记步骤出错。')
const alternativeLabel = flag('alternativeLabel', '将标题放在步骤图标下方。')
const tabChange = prop('onChange', '(event, value) => void', '点击未选中项时，第二个参数返回目标项的值。')

export default {
    Drawer: {
        props: [
            open, children('抽屉面板内的内容。'), onClose,
            prop('anchor', "'left' | 'right' | 'top' | 'bottom'", '抽屉贴靠的屏幕边缘。', "'left'"),
            prop('variant', "'temporary' | 'persistent' | 'permanent'", '临时抽屉带遮罩，常驻抽屉可滑动开合，固定抽屉始终显示。', "'temporary'"),
            prop('elevation', 'number', '临时抽屉的阴影等级。其他模式固定为 0。', '16'),
            flag('hideBackdrop', '将临时抽屉的遮罩设为透明。'),
            prop('ModalProps', 'object', '传给临时抽屉外层 Modal 的属性。', '{}'),
            paperProps, prop('SlideProps', 'object', '传给滑动过渡组件的属性。', '{}'),
            prop('TransitionComponent', 'ReactComponent', '设置开合动画组件。', 'Slide'),
            slideDuration('transitionDuration'), ...appearance,
        ],
    },
    Menu: {
        props: [
            open, children('菜单项，通常为多个 MenuItem。'), onClose,
            prop('MenuListProps', 'object', '传给内部 MenuList 的属性。', '{}'),
            ...positioning, ...appearance,
        ],
        note: 'Menu 基于 Popover。选择菜单项后，请在 MenuItem 的 onClick 中关闭菜单。',
    },
    MenuItem: {
        description: '在 Menu 中作为可点击的列表项，也可为 Select 提供选项。',
        props: [prop('value', 'string | number', '在 Select 中作为选项的返回值。'), ...listItemProps],
        // [AI] 2026-12-27：区分两种选择器对菜单项的支持。
        note: '原生 Select 仅读取 value 和子文本。设为 native={false} 时也支持菜单项样式、禁用和点击事件。',
    },
    MenuList: { description: 'Menu 内部的列表容器，沿用 List 的属性。', props: listProps },
    Tabs: {
        props: [
            children('一组 Tab 元素。'),
            prop('value', 'number | string', '选中项的 value。子项没有指定 value 时使用从 0 开始的索引。', 'null'),
            tabChange, prop('variant', "'standard' | 'fullWidth' | 'scrollable'", '默认排列、均分宽度或允许滚动。', "'standard'"),
            orientation, flag('centered', '非滚动模式下居中排列。'),
            prop('scrollButtons', "'auto' | 'on' | 'off'", '可滚动模式下，按需显示、始终显示或隐藏滚动按钮。', "'auto'"),
            prop('indicatorColor', "'primary' | 'secondary'", '选中指示条颜色。', "'secondary'"),
            prop('textColor', "'inherit' | 'primary' | 'secondary'", '选项文字的配色。', "'inherit'"), ...appearance,
        ],
    },
    Tab: {
        description: 'Tabs 中的单个选项，由父组件决定选中状态。',
        props: [
            prop('label', 'ReactNode', '选项文字。', 'null'), prop('icon', 'ReactNode', '选项图标。', 'null'),
            prop('value', 'number | string', '选项标识，未指定时由 Tabs 分配索引。', 'null'),
            disabled, flag('wrapped', '启用多行标签的文字样式。'), onClick, tabChange, ...appearance,
        ],
        note: '在 Tabs 中，onChange 由父组件注入，请在 Tabs 上监听切换事件。',
    },
    TabScrollButton: {
        description: '滚动选项卡两端的方向按钮。',
        props: [prop('direction', "'left' | 'right'", '箭头方向。', "'left'"), orientation,
            flag('disabled', '隐藏箭头。当前版本仍会响应点击，禁用时请移除回调。'), onClick, ...appearance],
    },
    Stepper: {
        props: [
            children('按流程顺序放置的 Step 元素。'),
            prop('activeStep', 'number', '当前步骤索引，从 0 开始。线性模式下设为步骤总数表示全部完成。', '0'),
            orientation, alternativeLabel,
            flag('nonLinear', '由调用方控制各步骤的 completed 和 disabled 状态。'),
            prop('connector', 'ReactElement | null', '设置步骤之间的连接线，传 null 可隐藏。', '<StepConnector />'), ...appearance,
        ],
    },
    Step: {
        description: '将 Stepper 计算的状态、方向和序号传给步骤内的子元素。',
        props: [
            children('使用 StepLabel、StepButton 或 StepContent。直接子元素不要使用 Fragment。'),
            ...stepStates, prop('index', 'number', '所在位置，通常由 Stepper 传入。'),
            prop('last', 'boolean', '是否为最后一步。'), orientation, alternativeLabel, ...appearance,
        ],
    },
    StepLabel: {
        description: '展示步骤图标、标题和可选的补充说明。',
        props: [
            children('步骤标题。'), stepIcon, optional, error, ...stepStates, alternativeLabel, orientation,
            prop('StepIconComponent', 'ReactComponent', '自定义步骤图标组件。存在 icon 时默认使用 StepIcon。'),
            prop('StepIconProps', 'object', '传给图标组件的属性。'), ...appearance,
        ],
    },
    StepButton: {
        description: '可点击的步骤标题。可在非线性步骤条中用于切换步骤。',
        props: [children('步骤文字或单个 StepLabel。'), stepIcon, optional, onClick, ...stepStates, orientation, alternativeLabel, ...appearance],
    },
    StepContent: {
        description: '垂直步骤条中随当前步骤展开的内容。',
        props: [
            children('步骤说明或表单。'), prop('active', 'boolean', '当前步骤激活时展开。'),
            prop('last', 'boolean', '最后一步不继续绘制连接线。'),
            prop('TransitionComponent', 'ReactComponent', '展开和收起内容的组件。', 'Collapse'),
            duration, prop('TransitionProps', 'object', '传给过渡组件的属性。'), ...appearance,
        ],
    },
    StepConnector: {
        description: '绘制相邻步骤之间的连接线，状态由 Stepper 传入。',
        props: [orientation, alternativeLabel, ...stepStates, ...appearance],
    },
    StepIcon: {
        description: '根据步骤状态显示序号、完成标记或错误提示。自定义元素会原样显示。',
        props: [stepIcon, prop('active', 'boolean', '突出显示当前序号。'), prop('completed', 'boolean', '显示完成标记。'), error],
    },
}
