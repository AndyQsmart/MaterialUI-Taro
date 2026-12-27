import { prop, children, flag, className, appearance, disabled, onClick } from './common'

const square = flag('square', '使用直角边框。')
const variant = prop('variant', "'elevation' | 'outlined'", '使用阴影或描边。描边模式不使用 elevation。', "'elevation'")

export default {
    Accordion: {
        props: [
            children('将 AccordionSummary、AccordionDetails 和可选的 AccordionActions 作为直接子元素。'),
            flag('expanded', '控制面板是否展开。'),
            prop('onChange', '(event, expanded: boolean) => void', '点击标题时返回事件和下一次展开状态，请同步更新 expanded。'),
            disabled, square, ...appearance,
        ],
    },
    AccordionSummary: {
        description: '手风琴面板中始终可见的标题栏。',
        props: [
            children('面板标题或摘要。'),
            prop('expandIcon', 'ReactNode', '标题旁的展开图标。', 'null'),
            prop('IconButtonProps', 'object', '传给展开图标外层 ButtonBase 的属性。', 'null'),
            prop('onClick', '(event) => void', '自定义点击处理会替代 Accordion 默认的 onChange 触发逻辑。'),
            ...appearance,
        ],
    },
    AccordionDetails: {
        description: '面板展开后显示的正文区域。',
        props: [children('面板的详细内容。'), className],
    },
    AccordionActions: {
        description: '面板展开后放在正文下方的操作区域。',
        props: [children('确认、取消等操作按钮。'), className],
    },
    AppBar: {
        props: [
            children('应用标题、导航和操作按钮。'),
            prop('position', "'fixed' | 'absolute' | 'relative' | 'static' | 'sticky'", '设置定位方式。嵌入文档流时可使用 static。', "'fixed'"),
            prop('color', "'primary' | 'secondary' | 'default'", '应用栏的背景与前景配色。', "'primary'"),
            ...appearance,
        ],
    },
    Card: {
        props: [
            children('卡片内的媒体、正文和操作区域。'),
            flag('raised', '将默认阴影等级从 2 提高到 8。'), variant,
            prop('elevation', 'number', '传入 0 到 24 的等级可覆盖 raised 对应的阴影。', 'raised ? 8 : 2'),
            square, onClick, ...appearance,
        ],
        note: 'Card 的其余属性会传给 Paper。',
    },
    Paper: {
        props: [
            children('放在纸张表面上的内容。'), variant,
            prop('elevation', 'number', '阴影等级，范围为 0 到 24。0 表示无阴影。', '1'),
            square, onClick, ...appearance,
        ],
    },
}
