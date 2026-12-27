import React, { useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, ScrollView, Navigator } from '@tarojs/components'
import LeftBar from '../../instance_component/LeftBar/LeftBar'
import { getApi, getComponent, getDemoApis, buttonApiUrl } from '../../instance_component/LeftBar/componentCatalog'
import styles from './BaseApi.module.scss'

export default function BaseApi({ name, doc }) {
    const api = getApi(name)
    useEffect(() => {
        Taro.setNavigationBarTitle({ title: api && doc ? `${name} API` : '组件 API' })
    }, [name, api, doc])

    if (!api || !doc) {
        return <View className={styles.content}>
            <Text className={styles.heading}>未找到该组件的 API</Text>
            <Navigator className={styles.link} openType='redirect' url={buttonApiUrl}>查看 Button API</Navigator>
        </View>
    }

    const { demo, demoIds } = api
    const related = getDemoApis(demo.id).filter(item => item.name !== name)
    const folder = name === 'FontAwesomeIcon' ? 'icon' : 'material_ui'
    const code = `import ${name} from '../../common_component/${folder}/${name}'`
    const copyImport = () => Taro.setClipboardData({ data: code }).catch(() => {
        Taro.showToast({ title: '复制失败，请重试', icon: 'none' })
    })

    return <View className={styles.container}>
        <LeftBar activeId={demo.id} activeApi={name} />
        <ScrollView scrollY className={styles.main}>
            <View className={styles.content}>
                <View className={styles.breadcrumb}>
                    <Text>组件 API / {demo.group}</Text>
                    <Navigator openType='redirect' url={demo.url} className={styles.back}>查看示例 ›</Navigator>
                </View>
                <Text className={styles.title}>{name} API</Text>
                <Text className={styles.description}>{doc.description || demo.description}</Text>
                <View className={styles.toolbar}>
                    <Text className={styles.heading}>Import 导入</Text>
                    <Text className={styles.back} onClick={copyImport}>复制导入</Text>
                </View>
                <Text className={styles.code} userSelect>{code}</Text>
                <Text className={styles.hint}>路径以 src/pages 下的二级页面为例。</Text>
                <View className={styles.toolbar}>
                    <Text className={styles.heading}>Props 属性</Text>
                    <Text className={styles.hint}>{doc.props.length} 项</Text>
                </View>
                <View className={styles.props}>
                    {doc.props.map(({ name: propName, type, value, description }) => (
                        <View key={propName} className={styles.prop}>
                            <View className={styles.row}>
                                <Text className={styles.name} userSelect>{propName}</Text>
                                {value !== undefined && <Text className={styles.defaultValue}>默认值 {value}</Text>}
                            </View>
                            <Text userSelect className={styles.type}>{type}</Text>
                            <Text className={styles.explanation}>{description}</Text>
                        </View>
                    ))}
                </View>
                {doc.note && <Text className={styles.description}>{doc.note}</Text>}
                {related.length > 0 && <View className={styles.section}>
                    <Text className={styles.heading}>相关 API</Text>
                    <View className={styles.row}>
                        {related.map(item => <Navigator key={item.name} className={styles.link} url={item.url} openType='redirect'>{item.name}</Navigator>)}
                    </View>
                </View>}
                <View className={styles.section}>
                    <Text className={styles.heading}>Demos 示例</Text>
                    <View className={styles.row}>
                        {demoIds.map(getComponent).map(item => <Navigator key={item.id} className={styles.link} url={item.url} openType='redirect'>{item.name} {item.label} ›</Navigator>)}
                    </View>
                </View>
            </View>
        </ScrollView>
    </View>
}
