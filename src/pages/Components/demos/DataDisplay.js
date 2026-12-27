import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { DemoSection } from '../../../instance_component/DemoPage/DemoPage'
import Avatar from '../../../common_component/material_ui/Avatar'
import Badge from '../../../common_component/material_ui/Badge'
import Chip from '../../../common_component/material_ui/Chip'
import Divider from '../../../common_component/material_ui/Divider'
import List from '../../../common_component/material_ui/List'
import ListItem from '../../../common_component/material_ui/ListItem'
import ListItemIcon from '../../../common_component/material_ui/ListItemIcon'
import ListItemText from '../../../common_component/material_ui/ListItemText'
import ListItemAvatar from '../../../common_component/material_ui/ListItemAvatar'
import ListSubheader from '../../../common_component/material_ui/ListSubheader'
import Typography from '../../../common_component/material_ui/Typography'
import Button from '../../../common_component/material_ui/Button'
import FontAwesomeIcon from '../../../common_component/icon/FontAwesomeIcon'
import logo from '../../index/logo.png'

export function AvatarDemo() {
    return <React.Fragment>
        <DemoSection title='Image, letter & icon 图片、文字与图标' code={`import logo from '../../index/logo.png'

<Avatar src={logo} />
<Avatar style={{ backgroundColor: '#2196f3' }}>M</Avatar>
<Avatar style={{ backgroundColor: '#f50057' }}>T</Avatar>
<Avatar><FontAwesomeIcon name="user" /></Avatar>`}>
            <Avatar src={logo} /><Avatar style={{ backgroundColor: '#2196f3' }}>M</Avatar><Avatar style={{ backgroundColor: '#f50057' }}>T</Avatar><Avatar><FontAwesomeIcon name='user' /></Avatar>
        </DemoSection>
        <DemoSection title='Sizes 自定义尺寸' description='使用 style 调整头像尺寸与形状。' code={`<Avatar style={{ width: '56rpx', height: '56rpx', fontSize: '24rpx' }}>S</Avatar>
<Avatar>M</Avatar>
<Avatar style={{ width: '112rpx', height: '112rpx' }}>L</Avatar>
<Avatar style={{ borderRadius: '12rpx', backgroundColor: '#2196f3' }}>MT</Avatar>`}>
            <Avatar style={{ width: '56rpx', height: '56rpx', fontSize: '24rpx' }}>S</Avatar><Avatar>M</Avatar><Avatar style={{ width: '112rpx', height: '112rpx' }}>L</Avatar><Avatar style={{ borderRadius: '12rpx', backgroundColor: '#2196f3' }}>MT</Avatar>
        </DemoSection>
    </React.Fragment>
}

export function BadgeDemo() {
    const [count, setCount] = useState(4)
    return <React.Fragment>
        <DemoSection title='Notification count 消息数量' description='按钮可调整邮件数量，showZero 让数量为 0 时仍显示徽章。铃铛有 120 条通知，超过 max 设置的 99 条时显示 99+。' column code={`const [count, setCount] = useState(4)

<View className="demo-row" style={{ justifyContent: 'center', gap: '64rpx' }}>
  <Badge badgeContent={count} color="secondary" showZero>
    <FontAwesomeIcon name="envelope" size="48rpx" />
  </Badge>
  <Badge badgeContent={120} color="primary" max={99}>
    <FontAwesomeIcon name="bell" size="48rpx" />
  </Badge>
</View>
<View className="demo-row" style={{ justifyContent: 'center' }}>
  <Button onClick={() => setCount(Math.max(0, count - 1))}>减少</Button>
  <Text className="demo-caption">{count}</Text>
  <Button onClick={() => setCount(count + 1)}>增加</Button>
</View>`}>
            <View className='demo-row' style={{ justifyContent: 'center', gap: '64rpx' }}>
                <Badge badgeContent={count} color='secondary' showZero>
                    <FontAwesomeIcon name='envelope' size='48rpx' />
                </Badge>
                <Badge badgeContent={120} color='primary' max={99}>
                    <FontAwesomeIcon name='bell' size='48rpx' />
                </Badge>
            </View>
            <View className='demo-row' style={{ justifyContent: 'center' }}>
                <Button onClick={() => setCount(Math.max(0, count - 1))}>减少</Button>
                <Text className='demo-caption'>{count}</Text>
                <Button onClick={() => setCount(count + 1)}>增加</Button>
            </View>
        </DemoSection>
        <DemoSection title='Dot badge 圆点提示' code={`<Badge variant="dot" color="secondary">
  <FontAwesomeIcon name="bell-o" size="48rpx" />
</Badge>`}><Badge variant='dot' color='secondary'><FontAwesomeIcon name='bell-o' size='48rpx' /></Badge></DemoSection>
    </React.Fragment>
}

export function ChipDemo() {
    const [chips, setChips] = useState(['Taro', 'React', 'Material'])
    return <React.Fragment>
        <DemoSection title='Colors & variants 颜色与样式' code={`<Chip label="Default" />
<Chip label="Primary" color="primary" />
<Chip label="Outlined" color="secondary" variant="outlined" />
<Chip label="Small" size="small" />
<Chip label="Disabled" disabled />`}>
            <Chip label='Default' /><Chip label='Primary' color='primary' /><Chip label='Outlined' color='secondary' variant='outlined' /><Chip label='Small' size='small' /><Chip label='Disabled' disabled />
        </DemoSection>
        <DemoSection title='Deletable chips 可删除标签' description='点击标签右侧的删除图标移除项目，使用重置按钮恢复。' column code={`const [chips, setChips] = useState(['Taro', 'React', 'Material'])

{chips.map(label => (
  <Chip key={label} label={label} avatar={<Avatar>{label[0]}</Avatar>}
    onDelete={() => setChips(chips.filter(item => item !== label))} />
))}
<Button onClick={() => setChips(['Taro', 'React', 'Material'])}>重置</Button>`}>
            <View className='demo-row'>{chips.map(label => <Chip key={label} label={label} avatar={<Avatar>{label[0]}</Avatar>} onDelete={() => setChips(chips.filter(item => item !== label))} />)}{!chips.length && <Text className='demo-caption'>标签已全部移除</Text>}</View>
            <Button color='primary' onClick={() => setChips(['Taro', 'React', 'Material'])}>重置</Button>
        </DemoSection>
    </React.Fragment>
}

export function DividerDemo() {
    return <React.Fragment>
        <DemoSection title='Horizontal dividers 水平分隔线' column code={`<Typography>第一段内容</Typography>
<Divider />
<Typography>第二段内容</Typography>
<Divider light />
<Typography>浅色分隔线</Typography>`}>
            <Typography>第一段内容</Typography><Divider /><Typography>第二段内容</Typography><Divider light /><Typography>浅色分隔线</Typography>
        </DemoSection>
        <DemoSection title='Vertical divider 垂直分隔线' code={`<View className="demo-row" style={{ height: '64rpx' }}>
  <Typography>编辑</Typography>
  <Divider orientation="vertical" />
  <Typography>预览</Typography>
</View>`}><View className='demo-row' style={{ height: '64rpx' }}><Typography>编辑</Typography><Divider orientation='vertical' /><Typography>预览</Typography></View></DemoSection>
    </React.Fragment>
}

export function IconsDemo() {
    const names = ['home', 'heart', 'star', 'user', 'search', 'cog', 'bell', 'check', 'cloud', 'folder', 'calendar', 'camera']
    return <View className='demo-icons'>
        <DemoSection title='Font Awesome 内置图标' description='图标字体已随项目打包，可以直接通过 name 使用。' code={`import FontAwesomeIcon from '../../common_component/icon/FontAwesomeIcon'

<FontAwesomeIcon name="home" />
<FontAwesomeIcon name="heart" />
<FontAwesomeIcon name="star" />`}>
            <View className='demo-icon-grid'>{names.map(name => <View key={name} className='demo-icon-cell'><FontAwesomeIcon name={name} /><Text className='demo-icon-cell-label'>{name}</Text></View>)}</View>
        </DemoSection>
        <DemoSection title='Sizes & colors 尺寸与颜色' code={`<FontAwesomeIcon name="heart" size="32rpx" color="#f50057" />
<FontAwesomeIcon name="heart" size="48rpx" color="#2196f3" />
<FontAwesomeIcon name="heart" size="72rpx" color="#4caf50" />`}>
            <FontAwesomeIcon name='heart' size='32rpx' color='#f50057' /><FontAwesomeIcon name='heart' size='48rpx' color='#2196f3' /><FontAwesomeIcon name='heart' size='72rpx' color='#4caf50' />
        </DemoSection>
    </View>
}

export function ListDemo() {
    const [selected, setSelected] = useState('收件箱')
    return <React.Fragment>
        <DemoSection title='Selectable list 可选择列表' description='列表项可以组合图标、文字与选中状态。' column code={`const [selected, setSelected] = useState('收件箱')

<List>
  {['收件箱', '已收藏', '草稿箱'].map((label, index) => (
    <ListItem key={label} button selected={selected === label}
      onClick={() => setSelected(label)}>
      <ListItemIcon><FontAwesomeIcon name={['inbox', 'star-o', 'file-text-o'][index]} /></ListItemIcon>
      <ListItemText primary={label} />
    </ListItem>
  ))}
</List>`}>
            <List>{['收件箱', '已收藏', '草稿箱'].map((label, index) => <ListItem key={label} button selected={selected === label} onClick={() => setSelected(label)}><ListItemIcon><FontAwesomeIcon name={['inbox', 'star-o', 'file-text-o'][index]} /></ListItemIcon><ListItemText primary={label} /></ListItem>)}</List>
            <Text className='demo-caption'>当前选择：{selected}</Text>
        </DemoSection>
        <DemoSection title='Avatar & secondary text 头像与辅助文字' column code={`<List>
  <ListSubheader>最近联系人</ListSubheader>
  <ListItem divider>
    <ListItemAvatar><Avatar>A</Avatar></ListItemAvatar>
    <ListItemText primary="Andy" secondary="今天 · 分享了一份设计稿" />
  </ListItem>
  <ListItem dense>
    <ListItemAvatar><Avatar>M</Avatar></ListItemAvatar>
    <ListItemText primary="Material" secondary="昨天 · 更新了组件示例" />
  </ListItem>
</List>`}>
            <List><ListSubheader>最近联系人</ListSubheader><ListItem divider><ListItemAvatar><Avatar>A</Avatar></ListItemAvatar><ListItemText primary='Andy' secondary='今天 · 分享了一份设计稿' /></ListItem><ListItem dense><ListItemAvatar><Avatar>M</Avatar></ListItemAvatar><ListItemText primary='Material' secondary='昨天 · 更新了组件示例' /></ListItem></List>
        </DemoSection>
    </React.Fragment>
}

export function TypographyDemo() {
    return <React.Fragment>
        <DemoSection title='Type scale 字体层级' description='根据内容的主次关系选择对应的文字样式。' column code={`{['h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'caption', 'button'].map(variant => (
  <Typography key={variant} variant={variant}>{variant} · 清晰的阅读层级</Typography>
))}`}>
            {['h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'caption', 'button'].map(variant => <Typography key={variant} variant={variant}>{variant} · 清晰的阅读层级</Typography>)}
        </DemoSection>
        <DemoSection title='Text colors 文字颜色' column code={`<Typography color="primary">Primary 主题色</Typography>
<Typography color="secondary">Secondary 辅助色</Typography>
<Typography color="textSecondary">辅助说明文字</Typography>
<Typography color="error">错误提示文字</Typography>`}>
            <Typography color='primary'>Primary 主题色</Typography><Typography color='secondary'>Secondary 辅助色</Typography><Typography color='textSecondary'>辅助说明文字</Typography><Typography color='error'>错误提示文字</Typography>
        </DemoSection>
    </React.Fragment>
}
