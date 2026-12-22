//Задача : По каждому из пукнта дать обьяснение что происходит при рендере и почему.
//Убрать из вывода продукты которые имеют статус inStock - false ( нету в наличии )


const products = [
    {
        id: 101,
        name: 'Механическая клавиатура Keychron K2',
        slug: 'keychron-k2',
        price: 3499,
        oldPrice: 3999,
        imageUrl: 'https://shelter.pl/cdn/shop/files/K2-Alu.jpg?v=1772797076',
        inStock: true
    },
    {
        id: 102,
        name: 'Мышь Logitech G305',
        slug: 'logitech-g305',
        price: 1799,
        oldPrice: null,
        imageUrl: 'https://www.atiscomputer.com/Files/132384/Img/05/LogitechGG305LightspeedWirelessGamingMouseNoir2-zoom.jpg',
        inStock: true
    },
    {
        id: 103,
        name: 'Наушники HyperX Cloud III',
        slug: 'hyperx-cloud-iii',
        price: 3299,
        oldPrice: null,
        imageUrl: 'https://image.ceneostatic.pl/data/products/153937302/9b506e28-02b7-4d1a-b63d-915dcd552c55_i-hyperx-cloud-iii-czarno-czerwony-727a9aa.jpg',
        inStock: false
    },
    {
        id: 104,
        name: 'Монитор AOC 24G4X',
        slug: 'aoc-24g4x',
        price: 6499,
        oldPrice: 7299,
        imageUrl: 'https://re-view.top/storage/images/eea92ad0a1c39d583165d5209f22c65b.jpeg',
        inStock: true
    }
];

