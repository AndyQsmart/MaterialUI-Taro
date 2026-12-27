import React from 'react'
import { View, Text } from '@tarojs/components'
import BasePageComponent from '../../instance_component/BasePageComponent/BasePageComponent'
import DemoPage, { DemoSection } from '../../instance_component/DemoPage/DemoPage'
import Button from '../../common_component/material_ui/Button'
import IconButton from '../../common_component/material_ui/IconButton'
import FontAwesomeIcon from '../../common_component/icon/FontAwesomeIcon'

const variants = [
    { variant: 'contained', title: 'Contained Buttons 实心按钮', description: '实心按钮具有较高的强调程度，适合页面中的主要操作。' },
    { variant: 'text', title: 'Text Buttons 文本按钮', description: '文本按钮适合卡片、对话框等场景中的次要操作。' },
    { variant: 'outlined', title: 'Outlined Buttons 描边按钮', description: '描边按钮具有中等程度的强调，适合与主要操作并列展示。' },
]

export default class ButtonPage extends BasePageComponent {
    state = { count: 0 }

    render() {
        return <DemoPage componentId='button'>
            {variants.map(({ variant, title, description }) => <DemoSection key={variant} title={title} description={description}
                code={`<Button variant="${variant}">Default</Button>\n<Button variant="${variant}" color="primary">Primary</Button>\n<Button variant="${variant}" color="secondary">Secondary</Button>\n<Button variant="${variant}" disabled>Disabled</Button>`}>
                <Button variant={variant}>Default</Button><Button variant={variant} color='primary'>Primary</Button><Button variant={variant} color='secondary'>Secondary</Button><Button variant={variant} disabled>Disabled</Button>
            </DemoSection>)}
            <DemoSection title='Disable elevation 移除阴影' description='使用 disableElevation 获得更加平整的实心按钮。' code={'<Button variant="contained" color="primary" disableElevation>\n  Disable elevation\n</Button>'}>
                <Button variant='contained' color='primary' disableElevation>Disable elevation</Button>
            </DemoSection>
            <DemoSection title='Sizes 按钮尺寸' code={`<Button variant="outlined" color="primary" size="small">Small</Button>
<Button variant="outlined" color="primary" size="medium">Medium</Button>
<Button variant="outlined" color="primary" size="large">Large</Button>`}>
                {['small', 'medium', 'large'].map(size => <Button key={size} variant='outlined' color='primary' size={size}>{size}</Button>)}
            </DemoSection>
            <DemoSection title='Icons 图标按钮' description='使用图标辅助表达操作，也可以用 IconButton 呈现紧凑的操作入口。' code={`<Button variant="contained" color="primary"><FontAwesomeIcon name="cloud-upload" /> 上传</Button>
<Button variant="outlined" color="secondary"><FontAwesomeIcon name="trash-o" /> 删除</Button>
<IconButton color="primary"><FontAwesomeIcon name="heart" /></IconButton>`}>
                <Button variant='contained' color='primary'><FontAwesomeIcon name='cloud-upload' /> 上传</Button>
                <Button variant='outlined' color='secondary'><FontAwesomeIcon name='trash-o' /> 删除</Button>
                <IconButton color='primary'><FontAwesomeIcon name='heart' /></IconButton>
            </DemoSection>
            <DemoSection title='Click action 点击交互' description='点击按钮更新计数，验证按钮事件与禁用状态。' column code={`const [count, setCount] = useState(0)

<Button variant="contained" color="primary" onClick={() => setCount(count + 1)}>点击 +1</Button>
<Button disabled={count === 0} onClick={() => setCount(0)}>重置</Button>`}>
                <View className='demo-row'><Button variant='contained' color='primary' onClick={() => this.setState(({ count }) => ({ count: count + 1 }))}>点击 +1</Button><Button disabled={this.state.count === 0} onClick={() => this.setState({ count: 0 })}>重置</Button><Text className='demo-caption'>已点击 {this.state.count} 次</Text></View>
            </DemoSection>
            {this.renderApi('button')}
        </DemoPage>
    }
}
