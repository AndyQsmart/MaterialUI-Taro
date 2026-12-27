import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { DemoSection } from '../../../instance_component/DemoPage/DemoPage'
import Button from '../../../common_component/material_ui/Button'
import ButtonGroup from '../../../common_component/material_ui/ButtonGroup'
import Checkbox from '../../../common_component/material_ui/Checkbox'
import ColorPicker from '../../../common_component/material_ui/ColorPicker'
import Radio from '../../../common_component/material_ui/Radio'
import RadioGroup from '../../../common_component/material_ui/RadioGroup'
import FormControlLabel from '../../../common_component/material_ui/FormControlLabel'
import Select from '../../../common_component/material_ui/Select'
import MenuItem from '../../../common_component/material_ui/MenuItem'
import Switch from '../../../common_component/material_ui/Switch'
import TextField from '../../../common_component/material_ui/TextField'

export function ButtonGroupDemo() {
    const [choice, setChoice] = useState('One')
    return <React.Fragment>
        <DemoSection title='Basic groups 基础按钮组' description='组内按钮共享颜色、尺寸与样式。点击按钮查看当前选择。' column code={`const [choice, setChoice] = useState('One')

{['outlined', 'contained', 'text'].map(variant => (
  <ButtonGroup key={variant} variant={variant} color="primary">
    {['One', 'Two', 'Three'].map(label => (
      <Button key={label} onClick={() => setChoice(label)}>{label}</Button>
    ))}
  </ButtonGroup>
))}`}>
            {['outlined', 'contained', 'text'].map(variant => <ButtonGroup key={variant} variant={variant} color='primary'>
                {['One', 'Two', 'Three'].map(label => <Button key={label} onClick={() => setChoice(label)}>{label}</Button>)}
            </ButtonGroup>)}
            <Text className='demo-caption'>当前选择：{choice}</Text>
        </DemoSection>
        <DemoSection title='Vertical & disabled 纵向与禁用' code={`<ButtonGroup orientation="vertical" color="primary">
  <Button>One</Button><Button>Two</Button><Button>Three</Button>
</ButtonGroup>
<ButtonGroup disabled><Button>One</Button><Button>Two</Button></ButtonGroup>`}>
            <ButtonGroup orientation='vertical' color='primary'><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>
            <ButtonGroup disabled><Button>One</Button><Button>Two</Button></ButtonGroup>
        </DemoSection>
    </React.Fragment>
}

export function CheckboxDemo() {
    const [checked, setChecked] = useState({ primary: true, secondary: false })
    return <React.Fragment>
        <DemoSection title='Controlled checkboxes 受控复选框' description='点击控件或标签切换状态，多个选项可以同时选中。' column code={`const [checked, setChecked] = useState({ primary: true, secondary: false })

{['primary', 'secondary'].map(color => (
  <FormControlLabel key={color} label={color} control={<Checkbox color={color} />}
    checked={checked[color]}
    onChange={e => setChecked({ ...checked, [color]: e.detail.checked })} />
))}`}>
            <View className='demo-row'>{['primary', 'secondary'].map(color => <FormControlLabel key={color} label={color} control={<Checkbox color={color} />} checked={checked[color]} onChange={e => setChecked({ ...checked, [color]: e.detail.checked })} />)}</View>
            <Text className='demo-caption'>已选择：{Object.keys(checked).filter(key => checked[key]).join('、') || '无'}</Text>
        </DemoSection>
        <DemoSection title='Disabled 禁用状态' code={`<FormControlLabel disabled label="未选中" control={<Checkbox />} />
<FormControlLabel disabled checked label="已选中" control={<Checkbox />} />`}>
            <FormControlLabel disabled label='未选中' control={<Checkbox />} />
            <FormControlLabel disabled checked label='已选中' control={<Checkbox />} />
        </DemoSection>
    </React.Fragment>
}

export function RadioDemo() {
    const [value, setValue] = useState('taro')
    return <React.Fragment>
        <DemoSection title='Radio group 单选组' description='同组内只保留一个选中项。' column code={`const [value, setValue] = useState('taro')

<RadioGroup value={value} onChange={e => setValue(e.detail.value)}>
  <FormControlLabel value="taro" label="Taro" control={<Radio color="primary" />} />
  <FormControlLabel value="react" label="React" control={<Radio color="primary" />} />
  <FormControlLabel disabled value="other" label="暂不可选" control={<Radio />} />
</RadioGroup>`}>
            <RadioGroup value={value} onChange={e => setValue(e.detail.value)}>
                <FormControlLabel value='taro' label='Taro' control={<Radio color='primary' />} />
                <FormControlLabel value='react' label='React' control={<Radio color='primary' />} />
                <FormControlLabel disabled value='other' label='暂不可选' control={<Radio />} />
            </RadioGroup>
            <Text className='demo-caption'>当前选择：{value}</Text>
        </DemoSection>
        <DemoSection title='Colors 颜色' code={`<Radio checked color="primary" />
<Radio checked color="secondary" />
<Radio checked disabled />`}><Radio checked color='primary' /><Radio checked color='secondary' /><Radio checked disabled /></DemoSection>
    </React.Fragment>
}

export function SwitchDemo() {
    const [enabled, setEnabled] = useState(true)
    const [native, setNative] = useState(false)
    return <React.Fragment>
        <DemoSection title='Controlled switch 受控开关' description='设置修改后立即生效，适合通知、偏好等二元设置。' column code={`const [enabled, setEnabled] = useState(true)

<FormControlLabel label="接收通知" control={<Switch color="primary" />}
  checked={enabled} onChange={e => setEnabled(e.detail.checked)} />
<Switch disabled checked />
<Switch disabled />`}>
            <View className='demo-row'><FormControlLabel label='接收通知' control={<Switch color='primary' />} checked={enabled} onChange={e => setEnabled(e.detail.checked)} /><Switch disabled checked /><Switch disabled /></View>
            <Text className='demo-caption'>通知已{enabled ? '开启' : '关闭'}</Text>
        </DemoSection>
        <DemoSection title='Sizes & native 尺寸与原生样式' code={`<Switch size="small" checked />
<Switch size="medium" checked color="primary" />
<Switch size="large" checked />

const [native, setNative] = useState(false)
<Switch variant="native" checked={native}
  onChange={e => setNative(e.detail.value)} />`}>
            <Switch size='small' checked /><Switch size='medium' checked color='primary' /><Switch size='large' checked />
            <Switch variant='native' checked={native} onChange={e => setNative(e.detail.value)} />
        </DemoSection>
    </React.Fragment>
}

export function SelectDemo() {
    const [value, setValue] = useState('taro')
    const options = [<MenuItem key='taro' value='taro'>Taro</MenuItem>, <MenuItem key='react' value='react'>React</MenuItem>, <MenuItem key='material' value='material'>Material Design</MenuItem>]
    return <React.Fragment>
        <DemoSection title='Variants 选择器样式' description='点击选择器打开原生选择面板。三个示例共享同一个值。' column code={`const [value, setValue] = useState('taro')

{['standard', 'filled', 'outlined'].map(variant => (
  <Select key={variant} variant={variant} value={value}
    onChange={e => setValue(e.detail.value)}>
    <MenuItem value="taro">Taro</MenuItem>
    <MenuItem value="react">React</MenuItem>
    <MenuItem value="material">Material Design</MenuItem>
  </Select>
))}`}>
            {['standard', 'filled', 'outlined'].map(variant => <View className='demo-stack' key={variant}><Text className='demo-caption'>{variant}</Text><Select variant={variant} value={value} onChange={e => setValue(e.detail.value)}>{options}</Select></View>)}
            <Text className='demo-caption'>当前值：{value}</Text>
        </DemoSection>
        {/* [AI] 2026-12-27：与原生选择器共用选中值，便于对照两种模式。 */}
        <DemoSection title='Menu 自定义菜单' description='设置 native={false} 可在选择器旁打开菜单。' column code={`<Select native={false} value={value} onChange={e => setValue(e.detail.value)}>
  <MenuItem value="taro">Taro</MenuItem>
  <MenuItem value="react">React</MenuItem>
  <MenuItem value="material">Material Design</MenuItem>
</Select>`}>
            <Select native={false} value={value} onChange={e => setValue(e.detail.value)}>{options}</Select>
        </DemoSection>
        <DemoSection title='Disabled 禁用选择器' code={`<Select disabled variant="outlined" value="taro">
  <MenuItem value="taro">Taro</MenuItem>
</Select>`} column><Select disabled variant='outlined' value='taro'>{options}</Select></DemoSection>
    </React.Fragment>
}

export function TextFieldDemo() {
    const [value, setValue] = useState('')
    const [note, setNote] = useState('')
    return <React.Fragment>
        <DemoSection title='Variants 文本框样式' description='三个输入框共享同一份文字，输入时可以比较不同样式。' column code={`const [value, setValue] = useState('')

{['standard', 'filled', 'outlined'].map(variant => (
  <TextField key={variant} label={variant} variant={variant}
    value={value} onChange={e => setValue(e.detail.value)} />
))}`}>
            {['standard', 'filled', 'outlined'].map(variant => <TextField key={variant} fullWidth label={variant} variant={variant} value={value} onChange={e => setValue(e.detail.value)} />)}
            <Text className='demo-caption'>已输入 {value.length} 个字符</Text>
        </DemoSection>
        <DemoSection title='States & multiline 状态与多行' description='通过 error 表示校验错误，使用 multiline 编辑多行内容。' column code={`<TextField required error label="邮箱" value="invalid-email" variant="outlined" />
<TextField disabled label="不可编辑" value="Material-Taro" variant="filled" />

const [note, setNote] = useState('')
<TextField multiline rows={3} fullWidth label="备注" value={note}
  onChange={e => setNote(e.detail.value)} />`}>
            <TextField required error label='邮箱' value='invalid-email' variant='outlined' />
            <Text className='demo-caption'>请输入有效的邮箱地址</Text>
            <TextField disabled label='不可编辑' value='Material-Taro' variant='filled' />
            <TextField multiline rows={3} fullWidth label='备注' value={note} onChange={e => setNote(e.detail.value)} />
        </DemoSection>
    </React.Fragment>
}

export function ColorPickerDemo() {
    const [open, setOpen] = useState(false)
    const [color, setColor] = useState('#2196f3')
    return <React.Fragment>
        <DemoSection title='Pick a color 选择颜色' description='打开底部面板调整颜色，点击确定应用修改，点击取消放弃草稿。' code={`const [open, setOpen] = useState(false)
const [color, setColor] = useState('#2196f3')

<Button variant="contained" color="primary" onClick={() => setOpen(true)}>选择颜色</Button>
<ColorPicker open={open} value={color} onChange={setColor}
  onClose={() => setOpen(false)} />`}>
            <View className='demo-swatch' style={{ backgroundColor: color }} /><Text className='demo-caption'>{color}</Text>
            <Button variant='contained' color='primary' onClick={() => setOpen(true)}>选择颜色</Button>
            <ColorPicker open={open} value={color} onChange={setColor} onClose={() => setOpen(false)} />
        </DemoSection>
        <DemoSection title='Preset colors 预设颜色' description='也可以直接选择常用颜色，再打开面板进行微调。' code={`{['#2196f3', '#f50057', '#4caf50', '#ff9800'].map(value => (
  <Button key={value} onClick={() => setColor(value)}>{value}</Button>
))}`}>
            {['#2196f3', '#f50057', '#4caf50', '#ff9800'].map(value => <Button key={value} style={{ color: value }} onClick={() => setColor(value)}>{value}</Button>)}
        </DemoSection>
    </React.Fragment>
}
