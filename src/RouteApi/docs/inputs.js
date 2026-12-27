import { prop, children, flag, className, appearance, disabled, fullWidth, onClick, orientation, size, sizes } from './common'
import Button, { buttonColor, buttonVariant, elevation, ripple, centerRipple } from './button'

const checkColor = prop('color', "'default' | 'primary' | 'secondary'", '选中时的颜色。', "'secondary'")
const checkSize = prop('size', "'small' | 'medium'", '当前版本接受尺寸参数，但两种尺寸使用相同的样式。', "'medium'")
const checked = prop('checked', 'boolean', '当前是否选中。请在 onChange 中更新此值。')
const optionValue = prop('value', 'string | number', '标识该选项的值。')
const checkChange = prop('onChange', '(event) => void', '从 event.detail.checked 读取下一个选中状态。')
const radioChange = prop('onChange', '(event) => void', 'event.detail 包含选项的 value 和切换后的 checked。')
const fieldVariant = prop('variant', "'standard' | 'filled' | 'outlined'", '选择标准、填充或描边样式。', "'standard'")
const fieldColor = prop('color', "'primary' | 'secondary'", '聚焦时的主题色。', "'primary'")
const margin = prop('margin', "'none' | 'dense' | 'normal'", '设置控件的上下外边距。', "'none'")
const required = flag('required', '在标签后显示必填星号。')
const error = flag('error', '标记错误状态。')
const focused = flag('focused', '使用聚焦时的标签样式。')
const label = prop('label', 'ReactNode', '输入框标签。', 'null')
const inputFields = [
    prop('value', 'string | number', '受控输入值。', "''"),
    prop('onChange', '(event) => void', '输入和失焦时触发，从 event.detail.value 读取文本。'),
    prop('placeholder', 'string', '输入为空时的提示文字。', "''"),
    prop('type', 'string', '单行输入的原生类型，如 text、number 或 digit。', "'text'"),
    disabled, fullWidth, size,
    flag('multiline', '改用 Textarea 输入多行文字。'),
    prop('rows', 'number', '多行输入的固定行数。未设置时高度随内容变化。', 'null'),
    prop('minRows', 'number', '多行输入的最小显示行数。'),
    prop('maxRows', 'number', '多行输入的最大显示行数。'),
    prop('onFocus', '() => void', '输入框获得焦点后调用。'),
    prop('onBlur', '() => void', '输入框失去焦点后调用。'),
    prop('onConfirm', '(event) => void', '用户点击键盘确认键时调用。'),
    prop('inputProps', 'object', '传给原生 Input 或 Textarea 的属性，例如 maxlength、password、fixed。', '{}'),
]
const inputBase = [
    ...inputFields,
    prop('startAdornment', 'ReactNode', '输入内容前的图标或文字。', 'null'),
    prop('endAdornment', 'ReactNode', '输入内容后的图标或单位。', 'null'),
    flag('fixed', '多行输入位于固定定位区域时开启。'),
    ...appearance,
]
const underline = flag('disableUnderline', '移除底部横线。')
const denseMargin = prop('margin', "'none' | 'dense'", '调整输入区域的垂直间距。', "'none'")
const labelProps = [children('标签文字。'), fieldColor, focused, error, required,
    flag('disabled', '标记禁用状态。当前版本需要自行设置禁用文字的样式。'), ...appearance]

export default {
    Button,
    ButtonGroup: {
        props: [
            children('一组 Button。请在各按钮上分别绑定 onClick。'),
            prop('variant', buttonVariant, '统一组内按钮的样式。', "'outlined'"),
            orientation, buttonColor, sizes, fullWidth, disabled, elevation, ripple, className,
        ],
        note: '组内的 variant、color、size、disabled 和 disableRipple 由 ButtonGroup 统一传入。',
    },
    ButtonBase: {
        description: '提供按钮点击、禁用状态和触摸波纹，适合自定义按钮外观。',
        props: [children('按钮展示的内容。'), disabled, ripple, centerRipple, onClick, ...appearance],
        note: '其余属性会传给覆盖在内容上的原生 Button。',
    },
    IconButton: {
        description: '将图标作为紧凑的操作按钮。',
        props: [
            children('按钮内的图标。'), buttonColor, size,
            prop('edge', "false | 'start' | 'end'", '在起始边或结束边使用负外边距。', 'false'),
            disabled, ripple, prop('centerRipple', 'boolean', '从按钮中心开始波纹。', 'true'), onClick, ...appearance,
        ],
    },
    TouchRipple: {
        description: '管理触摸产生的多个波纹。通过 ref.current.start(event) 开始，调用 stop(event) 结束。',
        props: [flag('center', '从容器中心扩散，否则使用触摸位置。'), ...appearance],
    },
    Ripple: {
        description: '绘制单个波纹。通常由 TouchRipple 计算位置和大小。',
        props: [
            flag('in', '从 true 切换到 false 时开始退出。'), flag('pulsate', '使用脉动效果。'),
            prop('rippleX', 'number', '波纹中心的横坐标。', '0'),
            prop('rippleY', 'number', '波纹中心的纵坐标。', '0'),
            prop('rippleSize', 'number', '波纹直径。', '0'),
            prop('timeout', 'number', '退出后等待多少毫秒再回调。', '0'),
            prop('onExited', '() => void', '退出等待结束后调用，可在此移除波纹。'), ...appearance,
        ],
    },
    Checkbox: {
        props: [checked, checkChange, checkColor, checkSize, disabled, ...appearance],
        note: '用 FormControlLabel 包裹复选框，可让点击文字也切换选择状态。',
    },
    ColorPicker: {
        props: [
            prop('open', 'boolean', '控制底部选色面板的显示。'),
            prop('value', 'string', '当前颜色，格式为 #RRGGBB。'),
            prop('onChange', '(color: string) => void', '确认时直接返回十六进制颜色字符串。'),
            prop('onClose', '() => void', '确认、取消或点击遮罩时调用。确认时先触发 onChange。'),
        ],
    },
    Radio: {
        props: [optionValue, checked, radioChange, checkColor, checkSize, disabled, ...appearance],
        note: '在 RadioGroup 中使用时，由组根据 value 计算 checked 并处理变更。',
    },
    RadioGroup: {
        description: '根据 value 在子选项中选中一个值相同的项目。',
        props: [
            children('带有独立 value 的 Radio 或 FormControlLabel。'),
            prop('value', 'string | number', '当前选中值。与子选项的值严格匹配。', "''"),
            prop('onChange', '(event) => void', '从 event.detail.value 读取所选项的值。'),
            flag('row', '让选项横向排列。'), ...appearance,
        ],
    },
    FormControlLabel: {
        description: '将 Checkbox、Radio 或 Switch 与可点击的文字标签组合。',
        props: [
            prop('control', 'ReactElement', '必填。传入一个控件元素，例如 <Checkbox />。'),
            prop('label', 'ReactNode', '展示在控件旁边的标签。', "''"),
            prop('labelPlacement', "'start' | 'end' | 'top' | 'bottom'", '标签相对控件的位置。', "'end'"),
            optionValue, checked, disabled, radioChange, ...appearance,
        ],
    },
    Select: {
        props: [
            // [AI] 2026-12-27：标明原生面板与菜单模式的切换方式。
            children('使用 MenuItem 的 value 作为选项值，子文本作为显示名称。'),
            prop('native', 'boolean', '默认使用原生 Picker，设为 false 时使用自定义菜单。', 'true'),
            prop('value', 'string | number', '当前选中的选项值。', 'null'),
            prop('onChange', '(event) => void', 'event.detail.value 返回选项的 value，与原生 Picker 的索引不同。'),
            fieldVariant, disabled, ...appearance,
        ],
    },
    Switch: {
        props: [
            flag('checked', '当前是否开启。'),
            prop('variant', "'material' | 'native'", '使用自绘开关或原生 Taro Switch。', "'material'"),
            prop('onChange', '(event) => void', 'material 模式读取 event.detail.checked，native 模式读取 event.detail.value。'),
            checkColor, sizes, disabled, ...appearance,
        ],
        note: 'color 只应用于 material 模式。该模式下 large 与 medium 使用相同的尺寸。',
    },
    TextField: {
        props: [
            label, fieldVariant, ...inputFields, margin, fieldColor,
            flag('error', '将错误状态传给输入控件。标签的错误颜色请通过 InputLabelProps.error 设置。'),
            flag('required', '传递必填状态。需要星号时设置 InputLabelProps.required。'),
            prop('InputProps', 'object', '传给对应的 Input、FilledInput 或 OutlinedInput，可设置 startAdornment 等。', '{}'),
            prop('InputLabelProps', 'object', '传给 InputLabel，可指定 shrink、error 或 required。', '{}'),
            ...appearance,
        ],
        note: '可通过 ref.current.focus() 聚焦。当前版本需在组件外单独渲染校验提示文字。',
    },
    InputBase: {
        description: '封装原生 Input 和 Textarea，处理焦点、输入事件及前后缀。',
        props: [...inputBase, prop('renderSuffix', '(state) => ReactNode', '根据 startAdornment、focused、filled 渲染额外内容。')],
    },
    Input: {
        description: '带下划线的标准输入框，基于 InputBase。',
        props: [underline, fieldColor, error, ...inputBase],
    },
    FilledInput: {
        description: '带填充背景的输入框，基于 InputBase。',
        props: [flag('hiddenLabel', '无标签时调整内部留白。'), denseMargin, underline, fieldColor, error, ...inputBase],
    },
    OutlinedInput: {
        description: '带边框的输入框，边框顶部可为标签预留缺口。',
        props: [
            label, prop('notched', 'boolean', '控制缺口。默认根据焦点、已有值和前缀判断。', 'null'),
            denseMargin, fieldColor, flag('error', '向 InputBase 传递错误状态。当前描边样式不随此属性变化。'), ...inputBase,
        ],
    },
    InputLabel: {
        description: '输入框的浮动标签，通常由 TextField 控制收缩状态。',
        props: [
            flag('shrink', '缩小并上移标签。'), flag('disableAnimation', '关闭标签的过渡动画。'),
            prop('margin', "'dense' | 'normal'", '适配输入框的垂直间距。', "'dense'"), fieldVariant, ...labelProps,
        ],
    },
    FormControl: {
        description: '控制表单字段的宽度与外边距。',
        props: [children('输入框、标签等表单内容。'), margin, fullWidth, ...appearance],
    },
    FormLabel: { description: '为表单字段展示标题与必填标记。', props: labelProps },
    NotchedOutline: {
        description: '为描边输入框绘制带标签缺口的边框。',
        props: [label, flag('notched', '为标签打开边框缺口。'), ...appearance],
    },
}
