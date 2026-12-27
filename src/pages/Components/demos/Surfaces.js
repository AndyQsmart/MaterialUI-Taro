import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { DemoSection } from '../../../instance_component/DemoPage/DemoPage'
import Accordion from '../../../common_component/material_ui/Accordion'
import AccordionSummary from '../../../common_component/material_ui/AccordionSummary'
import AccordionDetails from '../../../common_component/material_ui/AccordionDetails'
import AppBar from '../../../common_component/material_ui/AppBar'
import Card from '../../../common_component/material_ui/Card'
import Paper from '../../../common_component/material_ui/Paper'
import Button from '../../../common_component/material_ui/Button'
import IconButton from '../../../common_component/material_ui/IconButton'
import Typography from '../../../common_component/material_ui/Typography'
import FontAwesomeIcon from '../../../common_component/icon/FontAwesomeIcon'

export function PaperDemo() {
    return <React.Fragment>
        <DemoSection title='Elevation 阴影层级' description='elevation 从 0 到 24，数值越大，表面看起来距离背景越远。' code={`{[0, 1, 3, 8, 16, 24].map(elevation => (
  <Paper key={elevation} elevation={elevation} className="demo-paper">
    <Typography>elevation {elevation}</Typography>
  </Paper>
))}`}>
            {[0, 1, 3, 8, 16, 24].map(elevation => <Paper key={elevation} elevation={elevation} className='demo-paper'><Typography>elevation {elevation}</Typography></Paper>)}
        </DemoSection>
        <DemoSection title='Outlined & square 描边与直角' code={`<Paper variant="outlined" className="demo-paper">Outlined</Paper>
<Paper variant="outlined" square className="demo-paper">Square</Paper>`}>
            <Paper variant='outlined' className='demo-paper'><Typography>Outlined</Typography></Paper>
            <Paper variant='outlined' square className='demo-paper'><Typography>Square</Typography></Paper>
        </DemoSection>
    </React.Fragment>
}

export function CardDemo() {
    const [saved, setSaved] = useState(false)
    return <React.Fragment>
        <DemoSection title='Content & actions 内容与操作' description='将标题、说明和相关操作放在同一张卡片中。' code={`const [saved, setSaved] = useState(false)

<Card className="demo-card">
  <View className="demo-card-cover"><FontAwesomeIcon name="leaf" /></View>
  <View className="demo-card-body">
    <Typography variant="h6">从一个好想法开始</Typography>
    <Typography color="textSecondary">用简单、清晰的组件构建下一款应用。</Typography>
    <Button color="primary" onClick={() => setSaved(!saved)}>
      {saved ? '已收藏' : '收藏灵感'}
    </Button>
  </View>
</Card>`}>
            <Card className='demo-card'><View className='demo-card-cover'><FontAwesomeIcon name='leaf' /></View><View className='demo-card-body'>
                <Typography variant='h6'>从一个好想法开始</Typography><Typography color='textSecondary'>用简单、清晰的组件构建下一款应用。</Typography>
                <View className='demo-actions'><Button color='primary' onClick={() => setSaved(!saved)}>{saved ? '已收藏' : '收藏灵感'}</Button></View>
            </View></Card>
        </DemoSection>
        <DemoSection title='Outlined card 描边卡片' code={`<Card variant="outlined" className="demo-card">
  <View className="demo-card-body">
    <Typography variant="h6">保持专注</Typography>
    <Typography>一次完成一件小事。</Typography>
  </View>
</Card>`}>
            <Card variant='outlined' className='demo-card'><View className='demo-card-body'><Typography variant='h6'>保持专注</Typography><Typography>一次完成一件小事。</Typography></View></Card>
        </DemoSection>
    </React.Fragment>
}

export function AppBarDemo() {
    const [action, setAction] = useState('点击应用栏中的操作')
    return <React.Fragment>
        <DemoSection title='App bar with actions 带操作的应用栏' description='示例使用 static 定位，让应用栏留在演示区域内。' column code={`const [action, setAction] = useState('点击应用栏中的操作')

<AppBar position="static" color="primary">
  <View className="demo-row" style={{ padding: '16rpx' }}>
    <IconButton color="inherit" onClick={() => setAction('打开菜单')}>
      <FontAwesomeIcon name="bars" />
    </IconButton>
    <Typography color="inherit">Material-Taro</Typography>
    <Button color="inherit" onClick={() => setAction('已登录')}>登录</Button>
  </View>
</AppBar>`}>
            <AppBar position='static' color='primary'><View className='demo-row' style={{ padding: '16rpx' }}>
                <IconButton color='inherit' onClick={() => setAction('打开菜单')}><FontAwesomeIcon name='bars' /></IconButton>
                <Typography color='inherit' style={{ flex: 1 }}>Material-Taro</Typography><Button color='inherit' onClick={() => setAction('已登录')}>登录</Button>
            </View></AppBar><Text className='demo-caption'>{action}</Text>
        </DemoSection>
        <DemoSection title='Colors 应用栏颜色' column code={`{['default', 'secondary'].map(color => (
  <AppBar key={color} position="static" color={color}>
    <View style={{ padding: '32rpx' }}><Typography color="inherit">{color}</Typography></View>
  </AppBar>
))}`}>
            {['default', 'secondary'].map(color => <AppBar key={color} position='static' color={color}><View style={{ padding: '32rpx' }}><Typography color='inherit'>{color}</Typography></View></AppBar>)}
        </DemoSection>
    </React.Fragment>
}

export function AccordionDemo() {
    const [expanded, setExpanded] = useState('one')
    return <React.Fragment>
        <DemoSection title='Controlled accordion 受控展开面板' description='点击标题展开或收起内容，此处同时只展开一个面板。' column code={`const [expanded, setExpanded] = useState('one')

{['one', 'two'].map((id, index) => (
  <Accordion key={id} expanded={expanded === id}
    onChange={(event, open) => setExpanded(open ? id : false)}>
    <AccordionSummary expandIcon={<FontAwesomeIcon name="angle-down" />}>
      <Typography>面板 {index + 1}</Typography>
    </AccordionSummary>
    <AccordionDetails><Typography>将详细内容放在这里。</Typography></AccordionDetails>
  </Accordion>
))}`}>
            <View>{['one', 'two'].map((id, index) => <Accordion key={id} expanded={expanded === id} onChange={(event, open) => setExpanded(open ? id : false)}>
                <AccordionSummary expandIcon={<FontAwesomeIcon name='angle-down' />}><Typography>面板 {index + 1}</Typography></AccordionSummary>
                <AccordionDetails><Typography>将详细内容放在这里。</Typography></AccordionDetails>
            </Accordion>)}</View>
        </DemoSection>
        <DemoSection title='Disabled 禁用面板' column code={`<Accordion disabled>
  <AccordionSummary><Typography>暂不可用的面板</Typography></AccordionSummary>
  <AccordionDetails><Typography>面板内容</Typography></AccordionDetails>
</Accordion>`}>
            <Accordion disabled><AccordionSummary><Typography>暂不可用的面板</Typography></AccordionSummary><AccordionDetails><Typography>面板内容</Typography></AccordionDetails></Accordion>
        </DemoSection>
    </React.Fragment>
}
