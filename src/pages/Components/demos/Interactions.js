import React, { useRef, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { DemoSection } from '../../../instance_component/DemoPage/DemoPage'
import Button from '../../../common_component/material_ui/Button'
import Paper from '../../../common_component/material_ui/Paper'
import Typography from '../../../common_component/material_ui/Typography'
import Dialog from '../../../common_component/material_ui/Dialog'
import TextField from '../../../common_component/material_ui/TextField'
import Backdrop from '../../../common_component/material_ui/Backdrop'
import CircularProgress from '../../../common_component/material_ui/CircularProgress'
import Skeleton from '../../../common_component/material_ui/Skeleton'
import Drawer from '../../../common_component/material_ui/Drawer'
import Menu from '../../../common_component/material_ui/Menu'
import MenuItem from '../../../common_component/material_ui/MenuItem'
import Tabs from '../../../common_component/material_ui/Tabs'
import Tab from '../../../common_component/material_ui/Tab'
import Stepper from '../../../common_component/material_ui/Stepper'
import Step from '../../../common_component/material_ui/Step'
import StepLabel from '../../../common_component/material_ui/StepLabel'
import Modal from '../../../common_component/material_ui/Modal'
import Popover from '../../../common_component/material_ui/Popover'
import Fade from '../../../common_component/material_ui/Fade'
import Grow from '../../../common_component/material_ui/Grow'
import Zoom from '../../../common_component/material_ui/Zoom'
import Slide from '../../../common_component/material_ui/Slide'
import Collapse from '../../../common_component/material_ui/Collapse'

function DialogEditor() {
    const [draft, setDraft] = useState('')
    return <TextField placeholder='请输入草稿内容' value={draft} onChange={e => setDraft(e.detail.value)} />
}

export function DialogDemo() {
    const [open, setOpen] = useState(false)
    const [result, setResult] = useState('尚未确认')
    const [fullScreen, setFullScreen] = useState(false)
    return <React.Fragment>
        <DemoSection title='Confirmation dialog 确认对话框' description='操作前提供说明，让用户选择取消或继续。点击遮罩也可以关闭。' column code={`const [open, setOpen] = useState(false)
const [result, setResult] = useState('尚未确认')

<Button variant="contained" color="primary" onClick={() => setOpen(true)}>打开对话框</Button>
<Dialog open={open} onClose={() => setOpen(false)}>
  <View className="demo-dialog-content">
    <Typography variant="h6">保存更改？</Typography>
    <Typography>确认后将保存当前设置。</Typography>
    <Button onClick={() => setOpen(false)}>取消</Button>
    <Button color="primary" onClick={() => { setResult('已保存'); setOpen(false) }}>确认保存</Button>
  </View>
</Dialog>`}>
            <View className='demo-row'><Button variant='contained' color='primary' onClick={() => setOpen(true)}>打开对话框</Button><Text className='demo-caption'>{result}</Text></View>
            <Dialog open={open} onClose={() => setOpen(false)}><View className='demo-dialog-content'><Typography variant='h6'>保存更改？</Typography><Typography>确认后将保存当前设置。</Typography><View className='demo-actions'><Button onClick={() => setOpen(false)}>取消</Button><Button color='primary' onClick={() => { setResult('已保存'); setOpen(false) }}>确认保存</Button></View></View></Dialog>
        </DemoSection>
        <DemoSection title='Full screen 全屏对话框' description='输入草稿后关闭，再次打开时输入框会重置。给 Dialog 添加 keepMounted 可以保留草稿。' code={`function DialogEditor() {
  const [draft, setDraft] = useState('')
  return <TextField placeholder="请输入草稿内容" value={draft}
    onChange={e => setDraft(e.detail.value)} />
}

<Dialog fullScreen open={fullScreen} onClose={() => setFullScreen(false)}>
  <View className="demo-dialog-content">
    <Typography variant="h6">全屏编辑</Typography>
    <DialogEditor />
    <Button onClick={() => setFullScreen(false)}>完成并关闭</Button>
  </View>
</Dialog>`}>
            <Button variant='outlined' color='primary' onClick={() => setFullScreen(true)}>全屏对话框</Button>
            <Dialog fullScreen open={fullScreen} onClose={() => setFullScreen(false)}>
                <View className='demo-dialog-content'>
                    <Typography variant='h6'>全屏编辑</Typography>
                    <DialogEditor />
                    <Button color='primary' onClick={() => setFullScreen(false)}>完成并关闭</Button>
                </View>
            </Dialog>
        </DemoSection>
    </React.Fragment>
}

export function BackdropDemo() {
    const [open, setOpen] = useState(false)
    return <DemoSection title='Backdrop with progress 带加载提示的遮罩' description='点击按钮显示遮罩，点击遮罩关闭。' code={`const [open, setOpen] = useState(false)

<Button variant="contained" color="primary" onClick={() => setOpen(true)}>显示遮罩</Button>
<Backdrop open={open} style={{ zIndex: 1400 }} onClick={() => setOpen(false)}>
  <View className="demo-stack" style={{ alignItems: 'center' }}>
    <CircularProgress color="secondary" />
    <Text style={{ color: '#fff' }}>点击任意位置关闭</Text>
  </View>
</Backdrop>`}>
        <Button variant='contained' color='primary' onClick={() => setOpen(true)}>显示遮罩</Button>
        <Backdrop open={open} style={{ zIndex: 1400 }} onClick={() => setOpen(false)}><View className='demo-stack' style={{ alignItems: 'center' }}><CircularProgress color='secondary' /><Text style={{ color: '#fff' }}>点击任意位置关闭</Text></View></Backdrop>
    </DemoSection>
}

export function ProgressDemo() {
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(25)
    return <React.Fragment>
        <DemoSection title='Colors & sizes 颜色与尺寸' description='任务进度未知时，圆弧会在旋转中伸缩。' code={`<CircularProgress size={48} />
<CircularProgress size={80} color="primary" />
<CircularProgress size={112} color="secondary" />`}>
            <CircularProgress size={48} /><CircularProgress size={80} color='primary' /><CircularProgress size={112} color='secondary' />
        </DemoSection>
        <DemoSection title='Determinate 确定进度' description='value 取值为 0 到 100，圆弧从正上方开始顺时针延伸。' code={`const [progress, setProgress] = useState(25)

<CircularProgress variant="determinate" value={progress} />
<Text>{progress}%</Text>
<Button color="primary" onClick={() => setProgress(progress === 100 ? 0 : progress + 25)}>
  {progress === 100 ? '归零' : '+25%'}
</Button>`}>
            <CircularProgress variant='determinate' value={progress} />
            <Text>{progress}%</Text>
            <Button color='primary' onClick={() => setProgress(progress === 100 ? 0 : progress + 25)}>
                {progress === 100 ? '归零' : '+25%'}
            </Button>
        </DemoSection>
        <DemoSection title='Fixed arc 固定弧长' description='右侧设置了 disableShrink，圆弧保持固定长度旋转。' code={`<CircularProgress thickness={5} />
<CircularProgress thickness={5} disableShrink />`}>
            <CircularProgress thickness={5} />
            <CircularProgress thickness={5} disableShrink />
        </DemoSection>
        <DemoSection title='Loading action 操作反馈' description='切换加载状态，观察按钮禁用与加载提示。' code={`const [loading, setLoading] = useState(false)

<Button variant="contained" color="primary" disabled={loading}
  onClick={() => setLoading(true)}>{loading ? '处理中' : '开始任务'}</Button>
{loading && <CircularProgress size={48} />}
<Button onClick={() => setLoading(false)}>重置</Button>`}>
            <Button variant='contained' color='primary' disabled={loading} onClick={() => setLoading(true)}>{loading ? '处理中' : '开始任务'}</Button>{loading && <CircularProgress size={48} />}<Button onClick={() => setLoading(false)}>重置</Button>
        </DemoSection>
    </React.Fragment>
}

export function SkeletonDemo() {
    const [loading, setLoading] = useState(true)
    return <React.Fragment>
        <DemoSection title='Shapes 占位形状' code={`<Skeleton show variant="circle" width={80} height={80} />
<Skeleton show variant="text" width="70%" height={40} />
<Skeleton show variant="rect" width="100%" height={160} />`} column>
            <Skeleton show variant='circle' width={80} height={80} /><Skeleton show variant='text' width='70%' height={40} /><Skeleton show variant='rect' width='100%' height={160} />
        </DemoSection>
        <DemoSection title='Content placeholder 内容占位' description='show 为 false 时展示 children，点击按钮切换预览。' column code={`const [loading, setLoading] = useState(true)

<Button onClick={() => setLoading(!loading)}>{loading ? '显示内容' : '模拟加载'}</Button>
<Skeleton show={loading} width="100%" height={64}>
  <Typography variant="h6">内容已准备就绪</Typography>
</Skeleton>`}>
            <Button color='primary' onClick={() => setLoading(!loading)}>{loading ? '显示内容' : '模拟加载'}</Button><Skeleton show={loading} width='100%' height={64}><Typography variant='h6'>内容已准备就绪</Typography></Skeleton>
        </DemoSection>
    </React.Fragment>
}

export function DrawerDemo() {
    const [anchor, setAnchor] = useState('left')
    const [open, setOpen] = useState(false)
    return <DemoSection title='Temporary drawers 临时抽屉' description='从四个方向滑出，点击遮罩或关闭按钮收起。' code={`const [anchor, setAnchor] = useState('left')
const [open, setOpen] = useState(false)

{['left', 'right', 'top', 'bottom'].map(side => (
  <Button key={side} onClick={() => { setAnchor(side); setOpen(true) }}>{side}</Button>
))}
<Drawer anchor={anchor} open={open} onClose={() => setOpen(false)}>
  <View className="demo-drawer-content">
    <Typography variant="h6">辅助面板</Typography>
    <Typography>这里可以放置导航、筛选或设置。</Typography>
    <Button onClick={() => setOpen(false)}>关闭抽屉</Button>
  </View>
</Drawer>`}>
        {['left', 'right', 'top', 'bottom'].map(side => <Button key={side} variant='outlined' color='primary' onClick={() => { setAnchor(side); setOpen(true) }}>{side}</Button>)}
        <Drawer anchor={anchor} open={open} onClose={() => setOpen(false)}><View className='demo-drawer-content'><Typography variant='h6'>辅助面板</Typography><Typography>这里可以放置导航、筛选或设置。</Typography><Button color='primary' onClick={() => setOpen(false)}>关闭抽屉</Button></View></Drawer>
    </DemoSection>
}

export function MenuDemo() {
    const anchorRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState('尚未选择')
    return <DemoSection title='Anchored menu 锚定菜单' description='点击打开菜单，选择一个选项后关闭并更新结果。' column code={`const anchorRef = useRef(null)
const [open, setOpen] = useState(false)
const [selected, setSelected] = useState('尚未选择')

<View ref={anchorRef}>
  <Button variant="contained" color="primary" onClick={() => setOpen(true)}>打开菜单</Button>
</View>
<Menu anchorEl={() => anchorRef.current} open={open} onClose={() => setOpen(false)}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
  {['个人资料', '我的账户', '退出登录'].map(label => (
    <MenuItem key={label} onClick={() => { setSelected(label); setOpen(false) }}>{label}</MenuItem>
  ))}
</Menu>`}>
        <View className='demo-row'><View ref={anchorRef}><Button variant='contained' color='primary' onClick={() => setOpen(true)}>打开菜单</Button></View><Text className='demo-caption'>{selected}</Text></View>
        <Menu anchorEl={() => anchorRef.current} open={open} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
            {['个人资料', '我的账户', '退出登录'].map(label => <MenuItem key={label} onClick={() => { setSelected(label); setOpen(false) }}>{label}</MenuItem>)}
        </Menu>
    </DemoSection>
}

export function TabsDemo() {
    const [value, setValue] = useState(0)
    return <React.Fragment>
        <DemoSection title='Basic tabs 基础选项卡' description='选项卡与下方内容同步切换。' column code={`const [value, setValue] = useState(0)

<Tabs value={value} onChange={(event, next) => setValue(next)}
  indicatorColor="primary" textColor="primary" variant="fullWidth">
  <Tab label="概览" /><Tab label="配置" /><Tab label="记录" />
</Tabs>
<Typography>{['在这里查看项目概览。', '在这里调整项目配置。', '在这里查看操作记录。'][value]}</Typography>`}>
            <Tabs value={value} onChange={(event, next) => setValue(next)} indicatorColor='primary' textColor='primary' variant='fullWidth'><Tab label='概览' /><Tab label='配置' /><Tab label='记录' /></Tabs>
            <Typography>{['在这里查看项目概览。', '在这里调整项目配置。', '在这里查看操作记录。'][value]}</Typography>
        </DemoSection>
        <DemoSection title='Disabled tab 禁用选项' column code={`<Tabs value={0} centered textColor="secondary">
  <Tab label="可用" /><Tab label="禁用" disabled />
</Tabs>`}><Tabs value={0} centered textColor='secondary'><Tab label='可用' /><Tab label='禁用' disabled /></Tabs></DemoSection>
    </React.Fragment>
}

export function StepperDemo() {
    const [activeStep, setActiveStep] = useState(0)
    const labels = ['填写信息', '确认内容', '完成提交']
    return <DemoSection title='Linear stepper 线性步骤条' description='点击下一步推进流程，完成后可以重置。' column code={`const [activeStep, setActiveStep] = useState(0)
const labels = ['填写信息', '确认内容', '完成提交']

<Stepper activeStep={activeStep} alternativeLabel>
  {labels.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
</Stepper>
<Button disabled={activeStep === 0} onClick={() => setActiveStep(activeStep - 1)}>上一步</Button>
<Button color="primary" onClick={() => setActiveStep(activeStep === 3 ? 0 : activeStep + 1)}>
  {activeStep === 3 ? '重新开始' : '下一步'}
</Button>`}>
        <Stepper activeStep={activeStep} alternativeLabel>{labels.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}</Stepper>
        <Text className='demo-caption'>{activeStep === 3 ? '所有步骤已完成' : `当前步骤：${labels[activeStep]}`}</Text>
        <View className='demo-actions'><Button disabled={activeStep === 0} onClick={() => setActiveStep(activeStep - 1)}>上一步</Button><Button color='primary' variant='contained' onClick={() => setActiveStep(activeStep === 3 ? 0 : activeStep + 1)}>{activeStep === 3 ? '重新开始' : '下一步'}</Button></View>
    </DemoSection>
}

export function ModalDemo() {
    const [open, setOpen] = useState(false)
    return <DemoSection title='Custom modal 自定义模态内容' description='Modal 负责展示层和遮罩，内容布局由调用方提供。' code={`const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>打开模态框</Button>
<Modal open={open} onClose={() => setOpen(false)}>
  <View className="demo-modal-position">
    <Paper className="demo-modal-card">
      <View className="demo-dialog-content">
        <Typography variant="h6">自定义内容</Typography>
        <Typography>在这里组织自己的模态布局。</Typography>
        <Button onClick={() => setOpen(false)}>关闭</Button>
      </View>
    </Paper>
  </View>
</Modal>`}>
        <Button variant='contained' color='primary' onClick={() => setOpen(true)}>打开模态框</Button>
        <Modal open={open} onClose={() => setOpen(false)}><View className='demo-modal-position'><Paper className='demo-modal-card'><View className='demo-dialog-content'><Typography variant='h6'>自定义内容</Typography><Typography>在这里组织自己的模态布局。</Typography><Button color='primary' onClick={() => setOpen(false)}>关闭</Button></View></Paper></View></Modal>
    </DemoSection>
}

export function PopoverDemo() {
    const anchorRef = useRef(null)
    const [open, setOpen] = useState(false)
    return <DemoSection title='Anchored content 锚定内容' description='弹出层显示在触发按钮下方，点击外部区域关闭。' code={`const anchorRef = useRef(null)
const [open, setOpen] = useState(false)

<View ref={anchorRef}>
  <Button variant="contained" color="primary" onClick={() => setOpen(true)}>显示提示</Button>
</View>
<Popover open={open} anchorEl={() => anchorRef.current}
  onClose={() => setOpen(false)}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
  <View className="demo-dialog-content">
    <Typography>这是一段与当前操作相关的补充说明。</Typography>
  </View>
</Popover>`}>
        <View ref={anchorRef}><Button variant='contained' color='primary' onClick={() => setOpen(true)}>显示提示</Button></View>
        <Popover open={open} anchorEl={() => anchorRef.current} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}><View className='demo-dialog-content'><Typography>这是一段与当前操作相关的补充说明。</Typography><Button color='primary' onClick={() => setOpen(false)}>知道了</Button></View></Popover>
    </DemoSection>
}

export function TransitionsDemo() {
    const [visible, setVisible] = useState(true)
    const [expanded, setExpanded] = useState(true)
    const containerRef = useRef(null)
    return <React.Fragment>
        <DemoSection title='Fade, Grow, Zoom & Slide 过渡效果' description='点击按钮切换所有示例。Slide 从预览框顶部滑入，省略 container 时从窗口边缘滑入。' column code={`const [visible, setVisible] = useState(true)
const containerRef = useRef(null)

<Button onClick={() => setVisible(!visible)}>切换动画</Button>
{[Fade, Grow, Zoom].map((Transition, index) => (
  <View className="demo-transition-stage" key={index}>
    <Transition in={visible} appear timeout={450}>
      <View className="demo-transition-tile">{['Fade', 'Grow', 'Zoom'][index]}</View>
    </Transition>
  </View>
))}
<View ref={containerRef} className="demo-transition-stage" style={{ overflow: 'hidden' }}>
  <Slide in={visible} appear timeout={450} container={() => containerRef.current}>
    <View className="demo-transition-tile">Slide</View>
  </Slide>
</View>`}>
            <Button color='primary' variant='outlined' onClick={() => setVisible(!visible)}>切换动画</Button>
            <View className='demo-icon-grid'>
                {[Fade, Grow, Zoom].map((Transition, index) => (
                    <View key={index} className='demo-transition-stage'>
                        <Transition in={visible} appear timeout={450}>
                            <View className='demo-transition-tile'>{['Fade', 'Grow', 'Zoom'][index]}</View>
                        </Transition>
                    </View>
                ))}
                <View ref={containerRef} className='demo-transition-stage'>
                    <Slide in={visible} appear timeout={450} container={() => containerRef.current}>
                        <View className='demo-transition-tile'>Slide</View>
                    </Slide>
                </View>
            </View>
        </DemoSection>
        <DemoSection title='Collapse 折叠动画' description='折叠会同时改变内容占据的布局高度。' column code={`const [expanded, setExpanded] = useState(true)

<Button onClick={() => setExpanded(!expanded)}>展开 / 收起</Button>
<Collapse in={expanded} timeout={400}>
  <Paper className="demo-paper"><Typography>这段内容会平滑地展开和收起。</Typography></Paper>
</Collapse>`}>
            <Button color='primary' onClick={() => setExpanded(!expanded)}>展开 / 收起</Button><Collapse in={expanded} timeout={400}><Paper className='demo-paper'><Typography>这段内容会平滑地展开和收起。</Typography></Paper></Collapse>
        </DemoSection>
    </React.Fragment>
}
