import React from 'react'
import { getCurrentInstance } from '@tarojs/taro'
import docs from '../../docs'
import BaseApi from '../../component/BaseApi'

export default function ComponentApi() {
    const { component } = getCurrentInstance().router.params
    return <BaseApi name={component} doc={docs[component]} />
}
