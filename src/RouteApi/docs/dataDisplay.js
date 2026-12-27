import { prop, children, flag, appearance, disabled, onClick, orientation, size } from './common'

const disableGutters = flag('disableGutters', '去掉默认的水平内边距。')
const dense = flag('dense', '使用紧凑的垂直间距。')
const inset = flag('inset', '在起始侧留出图标的空间。')
const alignItems = prop('alignItems', "'center' | 'flex-start'", '垂直居中或靠上对齐，多行文字常用 flex-start。', "'center'")
export const listProps = [
    children('列表项和分组标题。可将 ListSubheader 直接作为子元素。'),
    flag('disablePadding', '去掉列表上下内边距。'), dense, ...appearance,
]
export const listItemProps = [
    children('列表项中的文本、图标或操作。'), alignItems, dense, disabled, disableGutters,
    flag('divider', '在底部添加分隔线。'), flag('selected', '突出显示选中项。'), onClick, ...appearance,
]

export default {
    Avatar: {
        props: [
            prop('src', 'string', '头像图片地址。', "''"),
            children('可放入首字母或图标。与 src 同时传入时两者都会渲染。'),
            prop('component', 'ReactComponent', '替换头像的根容器。', 'View'), onClick, ...appearance,
        ],
    },
    Badge: {
        props: [
            children('定位徽章的目标内容。'), prop('badgeContent', 'number | string', '显示的计数或短文字。'),
            prop('variant', "'standard' | 'dot'", '显示内容或仅显示圆点。', "'standard'"),
            prop('color', "'default' | 'primary' | 'secondary' | 'error'", '徽章的配色。', "'default'"),
            prop('max', 'number', '计数超过上限时在上限后显示加号，例如 99+。', '99'),
            flag('showZero', '当内容为 0 时也显示徽章。'),
            prop('invisible', 'boolean', '强制隐藏徽章。'),
            prop('anchorOrigin', "{ vertical: 'top' | 'bottom', horizontal: 'left' | 'right' }", '指定徽章所在的角。', "{ vertical: 'top', horizontal: 'right' }"),
            prop('overlap', "'rectangle' | 'rectangular' | 'circle' | 'circular'", '按矩形或圆形目标调整偏移量。', "'rectangle'"), ...appearance,
        ],
    },
    Chip: {
        props: [
            prop('label', 'ReactNode', '标签内显示的内容。', "''"),
            prop('variant', "'default' | 'outlined'", '使用填充或描边。', "'default'"),
            prop('color', "'default' | 'primary' | 'secondary'", '标签配色。', "'default'"),
            size, disabled,
            prop('avatar', 'ReactElement', '标签前的头像，优先于 icon。', 'null'),
            prop('icon', 'ReactElement', '标签前的图标。', 'null'), onClick,
            prop('onDelete', '(event) => void', '传入后显示删除按钮。点击时阻止冒泡，由调用方移除标签。', 'null'),
            prop('deleteIcon', 'ReactElement', '提供 onDelete 时替换默认删除图标。', 'null'), ...appearance,
        ],
    },
    Divider: {
        props: [
            orientation, prop('variant', "'fullWidth' | 'inset' | 'middle'", '水平分隔线可铺满、单侧缩进或两侧留白。', "'fullWidth'"),
            flag('flexItem', '让垂直分隔线在弹性布局中拉伸。'), flag('light', '使用较浅的线条。'), ...appearance,
        ],
    },
    FontAwesomeIcon: {
        description: '使用项目内置的 Font Awesome 4.7 字体图标。',
        props: [
            prop('name', 'string', '图标名，省略 fa- 前缀，例如 heart 或 cloud-upload。'),
            prop('size', 'number | string', '图标字号，建议使用带单位的值，例如 40rpx。'),
            prop('color', 'string', '图标颜色，例如 #1976d2。'), onClick,
            prop('className', 'string', '附加样式类。'), prop('style', 'object', '文字样式。size 和 color 优先于同名样式。'),
        ],
    },
    Icon: {
        description: '使用 Material Icons 样式显示字符。图标示例页使用的是另一套 FontAwesomeIcon。',
        props: [children('图标字体对应的字符或名称。'), onClick, ...appearance],
    },
    List: {
        props: listProps,
        note: '列表项的紧凑模式需要在 ListItem 上单独设置 dense。',
    },
    ListItem: {
        description: '组合列表中的图标、头像、正文和操作。',
        props: [flag('button', '启用可点击样式和触摸波纹。'), ...listItemProps],
    },
    ListItemText: {
        description: '在列表项中展示主标题和副标题。',
        props: [
            prop('primary', 'ReactNode', '主标题。', 'null'), prop('secondary', 'ReactNode', '副标题。', 'null'),
            inset, flag('disableTypography', '直接显示原始节点，不使用 Typography 包装。'),
            prop('primaryTypographyProps', 'object', '传给主标题 Typography 的属性。', '{}'),
            prop('secondaryTypographyProps', 'object', '传给副标题 Typography 的属性。', '{}'), ...appearance,
        ],
    },
    ListItemIcon: {
        description: '为列表项前的图标留出对齐空间。',
        props: [children('列表项图标。'), alignItems, ...appearance],
    },
    ListItemAvatar: {
        description: '为列表项前的头像留出对齐空间。',
        props: [children('列表项头像。'), alignItems, ...appearance],
    },
    ListItemSecondaryAction: {
        description: '在列表项末尾放置独立的辅助操作。',
        props: [children('按钮、开关等操作控件。'), onClick, ...appearance],
    },
    ListSubheader: {
        description: '为一组列表项显示分组标题。',
        props: [
            children('分组标题。'), prop('color', "'default' | 'primary' | 'inherit'", '标题颜色。', "'default'"),
            disableGutters, flag('disableSticky', '取消标题的吸顶定位。'), inset, ...appearance,
        ],
    },
    Typography: {
        props: [
            children('排版的文字或内联节点。'),
            prop('variant', "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'caption' | 'button'", '选择标题、副标题、正文、说明或按钮文字样式。', "'body1'"),
            prop('color', "'initial' | 'inherit' | 'primary' | 'secondary' | 'textPrimary' | 'textSecondary' | 'error'", '设置文字颜色。', "'initial'"),
            prop('display', "'initial' | 'block' | 'inline'", '设置块级或行内显示。', "'initial'"),
            prop('align', "'inherit' | 'left' | 'center' | 'right' | 'justify'", '文字的水平对齐方式。', "'inherit'"),
            flag('noWrap', '保持单行，空间不足时截断。请为容器限定宽度。'),
            flag('gutterBottom', '在文字下方添加留白。'), flag('paragraph', '添加段落底部间距。'), onClick, ...appearance,
        ],
    },
}
