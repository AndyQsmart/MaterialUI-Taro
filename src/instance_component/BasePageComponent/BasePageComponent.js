import React, { Component } from 'react'
import { View, Text, Navigator } from '@tarojs/components'
import { getDemoApis } from '../LeftBar/componentCatalog'
import styles from './BasePageComponent.module.scss'

class BasePageComponent extends Component {
    renderApi(componentId) {
        return <View className='demo-api'>
            <Text className='demo-section-title'>API 参考</Text>
            <View className='demo-row'>
                {getDemoApis(componentId).map(api => (
                    <Navigator key={api.name} className={styles.api_button} url={api.url} openType='redirect'>
                        {`<${api.name} />`}
                    </Navigator>
                ))}
            </View>
        </View>
    }
}

export default BasePageComponent
