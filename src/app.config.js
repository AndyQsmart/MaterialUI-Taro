export default {
    pages: [
        'pages/index/index',
        'pages/Button/ButtonPage',
        'pages/Components/ComponentPage',
    ],
    subPackages: [
        {
            root: 'RouteApi',
            pages: [
                'pages/ButtonApi/ButtonApi',
                'pages/ComponentApi/ComponentApi',
            ]
        },
    ],
    window: {
        backgroundTextStyle: 'light',
        navigationBarBackgroundColor: '#fff',
        navigationBarTitleText: 'Material-Taro',
        navigationBarTextStyle: 'black',
        backgroundColor: '#f9f9fc',
    },
}
