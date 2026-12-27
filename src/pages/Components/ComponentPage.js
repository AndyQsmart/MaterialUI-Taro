import React from 'react'
import BasePageComponent from '../../instance_component/BasePageComponent/BasePageComponent'
import Taro, { getCurrentInstance } from '@tarojs/taro'
import DemoPage from '../../instance_component/DemoPage/DemoPage'
import { getComponent } from '../../instance_component/LeftBar/componentCatalog'
import { ButtonGroupDemo, CheckboxDemo, ColorPickerDemo, RadioDemo, SelectDemo, SwitchDemo, TextFieldDemo } from './demos/Inputs'
import { AccordionDemo, AppBarDemo, CardDemo, PaperDemo } from './demos/Surfaces'
import { AvatarDemo, BadgeDemo, ChipDemo, DividerDemo, IconsDemo, ListDemo, TypographyDemo } from './demos/DataDisplay'
import { BackdropDemo, DialogDemo, ProgressDemo, SkeletonDemo, DrawerDemo, MenuDemo, TabsDemo, StepperDemo, ModalDemo, PopoverDemo, TransitionsDemo } from './demos/Interactions'

const demos = {
    'button-group': ButtonGroupDemo, checkbox: CheckboxDemo, 'color-picker': ColorPickerDemo,
    radio: RadioDemo, select: SelectDemo, switch: SwitchDemo, 'text-field': TextFieldDemo,
    accordion: AccordionDemo, 'app-bar': AppBarDemo, card: CardDemo, paper: PaperDemo,
    backdrop: BackdropDemo, dialog: DialogDemo, progress: ProgressDemo, skeleton: SkeletonDemo,
    drawer: DrawerDemo, menu: MenuDemo, tabs: TabsDemo, stepper: StepperDemo,
    avatar: AvatarDemo, badge: BadgeDemo, chip: ChipDemo, divider: DividerDemo,
    icons: IconsDemo, list: ListDemo, typography: TypographyDemo,
    modal: ModalDemo, popover: PopoverDemo, transitions: TransitionsDemo,
}

export default class ComponentPage extends BasePageComponent {
    componentId = getCurrentInstance().router.params.component

    componentDidMount() {
        const item = getComponent(this.componentId)
        Taro.setNavigationBarTitle({ title: item && demos[item.id] ? `${item.name} ${item.label}` : 'Paper 纸张' })
    }

    render() {
        const id = demos[this.componentId] ? this.componentId : 'paper'
        const Demo = demos[id]
        return <DemoPage componentId={id}><Demo key={id} />{this.renderApi(id)}</DemoPage>
    }
}
