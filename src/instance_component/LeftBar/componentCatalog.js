const componentUrl = id => `/pages/Components/ComponentPage?component=${id}`

// Keep navigation limited to components with working demos in this project.
export const componentGroups = [
    { id: 'inputs', name: 'Inputs 输入控件', icon: 'sliders', items: [
        ['button', 'Button', '按钮', 'hand-pointer-o', '通过轻点按钮触发动作或做出选择。'],
        ['button-group', 'Button Group', '按钮组', 'th-large', '将相关操作组合在一起，建立清晰的操作层级。'],
        ['checkbox', 'Checkbox', '复选框', 'check-square-o', '从一组选项中选择一个或多个项目。'],
        ['color-picker', 'Color Picker', '颜色选择器', 'eyedropper', '通过色板、色相滑块或十六进制值选择颜色。'],
        ['radio', 'Radio', '单选框', 'dot-circle-o', '从一组互斥选项中选择一个项目。'],
        // [AI] 2026-12-27：补充自定义菜单模式。
        ['select', 'Select', '选择器', 'caret-square-o-down', '通过原生选择面板或自定义菜单选择一个选项。'],
        ['switch', 'Switch', '开关', 'toggle-on', '切换设置的开启与关闭状态。'],
        ['text-field', 'Text Field', '文本框', 'i-cursor', '让用户输入和编辑文字，支持标准、填充和描边样式。'],
    ] },
    { id: 'surfaces', name: 'Surfaces 表面展示', icon: 'clone', items: [
        ['accordion', 'Accordion', '手风琴', 'bars', '将相关内容收纳在可展开的面板中。'],
        ['app-bar', 'App Bar', '应用栏', 'window-maximize', '展示页面标题与常用操作，为应用提供一致的入口。'],
        ['card', 'Card', '卡片', 'id-card-o', '将同一主题的内容和操作组织在一张卡片中。'],
        ['paper', 'Paper', '纸张', 'sticky-note-o', '使用表面、描边和阴影表达内容的层级。'],
    ] },
    { id: 'feedback', name: 'Feedback 用户反馈', icon: 'comment-o', items: [
        ['backdrop', 'Backdrop', '背景遮罩', 'adjust', '通过遮罩引导用户关注当前任务。'],
        ['dialog', 'Dialog', '对话框', 'commenting-o', '在浮层中展示需要用户确认的信息和操作。'],
        ['progress', 'Progress', '进度指示器', 'circle-o-notch', '在异步操作期间显示环形加载状态。'],
        ['skeleton', 'Skeleton', '骨架屏', 'align-left', '在内容加载完成前展示与布局对应的占位形状。'],
    ] },
    { id: 'navigation', name: 'Navigation 导航', icon: 'compass', items: [
        ['drawer', 'Drawer', '抽屉', 'columns', '从屏幕边缘滑出导航或辅助内容。'],
        ['menu', 'Menu', '菜单', 'list-ul', '通过锚定在按钮附近的菜单展示可执行操作。'],
        ['tabs', 'Tabs', '选项卡', 'folder-o', '在同一上下文中切换不同的内容面板。'],
        ['stepper', 'Stepper', '步骤条', 'ellipsis-h', '展示多步骤任务的当前进度。'],
    ] },
    { id: 'data-display', name: 'Data Display 数据展示', icon: 'th', items: [
        ['avatar', 'Avatar', '头像', 'user-circle-o', '使用图片、文字或图标表示用户与对象。'],
        ['badge', 'Badge', '徽章', 'bell-o', '在内容角落显示数量或状态提示。'],
        ['chip', 'Chip', '标签', 'tag', '以紧凑的形式展示属性、选择和可移除的项目。'],
        ['divider', 'Divider', '分隔线', 'minus', '用轻量的线条分隔列表和内容区域。'],
        ['icons', 'Icons', '图标', 'star-o', '使用项目内置的 Font Awesome 图标传达常见含义。'],
        ['list', 'List', '列表', 'list', '以连续的纵向布局展示文字、图标和操作。'],
        ['typography', 'Typography', '文字排版', 'font', '通过字号、字重和颜色建立清晰的阅读层级。'],
    ] },
    { id: 'utils', name: 'Utils 工具包', icon: 'wrench', items: [
        ['modal', 'Modal', '模态框', 'window-restore', '为自定义浮层提供遮罩和独立的展示层。'],
        ['popover', 'Popover', '弹出层', 'external-link', '在触发元素附近展示补充信息。'],
        ['transitions', 'Transitions', '过渡动画', 'exchange', '使用淡入、缩放、滑入和折叠平滑地切换内容。'],
    ] },
].map(group => ({ ...group, items: group.items.map(([id, name, label, icon, description]) => ({
    id, name, label, icon, description, group: group.name,
    url: id === 'button' ? '/pages/Button/ButtonPage' : componentUrl(id),
})) }))

export const components = componentGroups.reduce((items, group) => items.concat(group.items), [])
export const getComponent = id => components.find(item => item.id === id)
export const buttonApiUrl = '/RouteApi/pages/ButtonApi/ButtonApi'

// Most demos use one component with the same name. Keep the full prop
// descriptions in RouteApi so browsing demos doesn't load the documentation.
const apiNames = {
    button: ['Button', 'IconButton', 'ButtonBase', 'TouchRipple', 'Ripple'],
    checkbox: ['Checkbox', 'FormControlLabel'],
    radio: ['Radio', 'RadioGroup'],
    'text-field': ['TextField', 'Input', 'FilledInput', 'OutlinedInput', 'InputBase', 'InputLabel', 'FormControl', 'FormLabel', 'NotchedOutline'],
    accordion: ['Accordion', 'AccordionSummary', 'AccordionDetails', 'AccordionActions'],
    progress: ['CircularProgress'],
    menu: ['Menu', 'MenuItem', 'MenuList'],
    tabs: ['Tabs', 'Tab', 'TabScrollButton'],
    stepper: ['Stepper', 'Step', 'StepLabel', 'StepButton', 'StepContent', 'StepConnector', 'StepIcon'],
    icons: ['FontAwesomeIcon', 'Icon'],
    list: ['List', 'ListItem', 'ListItemText', 'ListItemIcon', 'ListItemAvatar', 'ListItemSecondaryAction', 'ListSubheader'],
    modal: ['Modal', 'Portal'],
    transitions: ['Fade', 'Grow', 'Zoom', 'Slide', 'Collapse'],
}

const relatedDemos = {
    Button: ['button-group'],
    IconButton: ['app-bar'],
    FormControlLabel: ['radio', 'switch'],
    MenuItem: ['select'],
    Paper: ['card', 'dialog'],
    Popover: ['menu'],
    Modal: ['dialog', 'drawer', 'popover'],
    Collapse: ['accordion'],
}

export const apiGroups = componentGroups.map(group => ({
    ...group,
    items: group.items.reduce((items, demo) => {
        const names = apiNames[demo.id] || [demo.name.replace(/ /g, '')]
        return items.concat(names.map(name => ({
            name, demo,
            demoIds: [demo.id, ...(relatedDemos[name] || [])],
            url: name === 'Button' ? buttonApiUrl : `/RouteApi/pages/ComponentApi/ComponentApi?component=${name}`,
        })))
    }, []),
}))

export const apis = apiGroups.reduce((items, group) => items.concat(group.items), [])
export const getApi = name => apis.find(api => api.name === name)
export const getDemoApis = id => [
    ...apis.filter(api => api.demo.id === id),
    ...apis.filter(api => api.demo.id !== id && api.demoIds.includes(id)),
]
