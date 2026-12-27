import React, { PureComponent } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Input, ScrollView } from '@tarojs/components'
import Drawer from '../../common_component/material_ui/Drawer'
import FontAwesomeIcon from '../../common_component/icon/FontAwesomeIcon'
import { componentGroups, components, apiGroups, apis } from './componentCatalog'
import styles from './LeftBar.module.scss'

class LeftBar extends PureComponent {
    static defaultProps = { className: '', activeId: '', activeApi: '' }
    state = { showDrawer: false, query: '', collapsed: {}, showApis: !!this.props.activeApi }

    isCurrent(item) {
        const { activeId, activeApi } = this.props
        return activeApi ? item.demo && item.name === activeApi : item.id === activeId
    }

    goPage = item => {
        this.setState({ showDrawer: false })
        if (!this.isCurrent(item)) Taro.redirectTo({ url: item.url })
    }

    renderNavigation() {
        const { query, collapsed, showApis } = this.state
        const normalize = text => text.toLowerCase().replace(/[-\s]/g, '')
        const apiMode = showApis || /api/i.test(query)
        const search = normalize(query).replace(/api/g, '')
        const groups = (apiMode ? apiGroups : componentGroups).map(group => ({ ...group,
            items: group.items.filter(item => {
                const demo = item.demo || item
                return [item.name, demo.name, demo.label, group.name].some(word => normalize(word).includes(search))
            }),
        })).filter(group => group.items.length)
        return (
            <View className={styles.navigation}>
                <View className={styles.brand}>
                    <View className={styles.brandIcon}><FontAwesomeIcon name='cubes' /></View>
                    <View><Text className={styles.brandName}>Material-Taro</Text><Text className={styles.brandCaption}>COMPONENT EXPLORER</Text></View>
                </View>
                <View className={styles.search}>
                    <FontAwesomeIcon name='search' />
                    <Input className={styles.searchInput} value={query} placeholder={apiMode ? '搜索 API…' : '搜索组件…'} onInput={e => this.setState({ query: e.detail.value })} />
                    {query && <View className={styles.clearSearch} onClick={() => this.setState({ query: '' })}><FontAwesomeIcon name='times-circle' /></View>}
                </View>
                <View className={styles.sections}>
                    {[false, true].map(isApi => <View key={String(isApi)}
                        className={`${styles.section} ${apiMode === isApi ? styles.selected : ''}`}
                        onClick={() => this.setState({ showApis: isApi, query: '', collapsed: {} })}>
                        {isApi ? `组件 API · ${apis.length}` : `组件示例 · ${components.length}`}
                    </View>)}
                </View>
                <ScrollView key={String(apiMode)} scrollY className={styles.navigationScroll}>
                    {groups.map(group => <View key={group.id} className={styles.group}>
                        <View className={styles.groupHeading} onClick={() => this.setState({ collapsed: { ...collapsed, [group.id]: !collapsed[group.id] } })}>
                            <FontAwesomeIcon name={group.icon} /><Text className={styles.groupName}>{group.name}</Text>
                            <FontAwesomeIcon name={collapsed[group.id] && !search ? 'angle-right' : 'angle-down'} />
                        </View>
                        {(!collapsed[group.id] || search) && group.items.map(item => <View key={item.url}
                            className={`${styles.item} ${this.isCurrent(item) ? styles.active : ''}`} onClick={() => this.goPage(item)}>
                            <Text>{item.name}{apiMode ? ' API' : ''}</Text>
                            <Text className={styles.itemLabel}>{apiMode ? item.demo.label : item.label}</Text>
                        </View>)}
                    </View>)}
                    {!groups.length && <View className={styles.empty}>没有找到“{query}”相关组件</View>}
                </ScrollView>
                <View className={styles.footer}><View className={styles.statusDot} /><Text>Taro 3 · React · Material Design</Text></View>
            </View>
        )
    }

    render() {
        const { activeId, className } = this.props
        const activeIndex = components.findIndex(item => item.id === activeId)
        // Keep the previous two entries in view when redirectTo recreates the page.
        const scrollTarget = activeIndex > 2 ? `rail-${components[activeIndex - 2].id}` : ''
        return <React.Fragment>
            <View className={`${styles.rail} ${className}`}>
                <View className={`${styles.railButton} ${styles.railMenu}`} onClick={() => this.setState({ showDrawer: true })}>
                    <FontAwesomeIcon name='bars' />
                    <Text className={styles.railLabel}>目录</Text>
                </View>
                <ScrollView scrollY className={styles.railScroll} scrollIntoView={scrollTarget}>
                    {componentGroups.map(group => <View key={group.id} className={styles.railGroup}>
                        {group.items.map(item => <View key={item.id} id={`rail-${item.id}`}
                            className={`${styles.railButton} ${item.id === activeId ? styles.railActive : ''}`}
                            onClick={() => this.goPage(item)}>
                            <FontAwesomeIcon name={item.icon} />
                            <Text className={styles.railLabel}>{item.label}</Text>
                        </View>)}
                    </View>)}
                </ScrollView>
            </View>
            <Drawer open={this.state.showDrawer} onClose={() => this.setState({ showDrawer: false })} PaperProps={{ className: styles.drawer }}>
                <View className={styles.closeDrawer} onClick={() => this.setState({ showDrawer: false })}><FontAwesomeIcon name='times' /><Text>关闭目录</Text></View>
                {this.renderNavigation()}
            </Drawer>
        </React.Fragment>
    }
}

export default LeftBar
