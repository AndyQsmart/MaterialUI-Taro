import React, { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, ScrollView, Navigator } from '@tarojs/components'
import LeftBar from '../LeftBar/LeftBar'
import { getComponent, getDemoApis } from '../LeftBar/componentCatalog'
import FontAwesomeIcon from '../../common_component/icon/FontAwesomeIcon'
import Button from '../../common_component/material_ui/Button'
import './DemoPage.scss'

export function DemoSection({ title, description, code, children, column = false }) {
    const [showCode, setShowCode] = useState(true)
    const [copied, setCopied] = useState(false)
    const copyCode = () => {
        Taro.setClipboardData({ data: code }).then(() => setCopied(true)).catch(() => {
            Taro.showToast({ title: '复制失败，请重试', icon: 'none' })
        })
    }
    return (
        <View className='demo-section'>
            <Text className='demo-section-title'>{title}</Text>
            {description && <Text className='demo-section-description'>{description}</Text>}
            <View className='demo-example'>
                <View className={`demo-preview ${column ? 'demo-preview-column' : ''}`}>{children}</View>
                <View className='demo-code-toolbar'>
                    <Text className='demo-code-language'>JSX</Text>
                    <Button size='small' onClick={() => setShowCode(!showCode)}>
                        <FontAwesomeIcon name='code' />　{showCode ? '收起代码' : '显示代码'}
                    </Button>
                    <Button size='small' onClick={copyCode}>{copied ? '已复制' : '复制代码'}</Button>
                </View>
                {showCode && <ScrollView scrollX className='demo-code-scroll'>
                    <View className='demo-code'><Text userSelect>{code}</Text></View>
                </ScrollView>}
            </View>
        </View>
    )
}

export default function DemoPage({ componentId, children }) {
    const item = getComponent(componentId)
    return (
        <View className='demo-shell'>
            <LeftBar activeId={componentId} />
            <ScrollView scrollY className='demo-main'>
                <View className='demo-content'>
                    <View className='demo-breadcrumb'><Text>Components 组件</Text><Text>/</Text><Text>{item.group}</Text></View>
                    <View className='demo-page-heading'>
                        <Text className='demo-page-title'>{item.name} <Text className='demo-page-title-cn'>{item.label}</Text></Text>
                        <Navigator className='demo-api-link' openType='redirect' url={getDemoApis(componentId)[0].url}>API <FontAwesomeIcon name='angle-right' /></Navigator>
                    </View>
                    <Text className='demo-page-description'>{item.description}</Text>
                    <View className='demo-heading-divider' />
                    {children}
                    <View className='demo-footer'><Text>Material-Taro</Text><Text>Material Design · Taro 3 / React</Text></View>
                </View>
            </ScrollView>
        </View>
    )
}
