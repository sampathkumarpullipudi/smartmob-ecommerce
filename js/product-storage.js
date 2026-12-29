const defaultMobiles = [
    {
        id: 1,
        name: "iPhone 17",
        brand: "Apple",
        price: 79999,
        oldPrice: 89999,
        discount: "11%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxBSZ2w_sigLkNTbrYzLFcYloZd-Q4oKl40bXj_1eMcg&s=10"
    },
    {
        id: 2,
        name: "Samsung Galaxy S25 Ultra",
        brand: "Samsung",
        price: 74999,
        oldPrice: 84999,
        discount: "12%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsoz1DrG9DQdYzP98F8nGGr1eEYyHswLOCaaRTkI4vVA&s=10"
    },
    {
        id: 3,
        name: "OnePlus 13",
        brand: "OnePlus",
        price: 88800,
        oldPrice: 130000,
        discount: "13%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXaKRkFc1ufPQrFHm-dFwJ6MVetMpbs63mmiHw3BLKng&s=10"
    },
    {
        id: 4,
        name: "Redmi Note 14 Pro",
        brand: "Redmi",
        price: 24999,
        oldPrice: 29999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ57icbvOdXAEmcWIZaSJAOKb9-iaa35H0mmSIiG_zaIQ&s=10"
    },
    {
        id: 5,
        name: "Google Pixel 9",
        brand: "Google",
        category: "Mobiles",
        price: 59999,
        oldPrice: 69999,
        discount: "14%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR32KB_9P87c3FTpIgKoV8kWxRjxd4k3Gj-loo9ptyDg&s=10"
    },
    {
        id: 6,
        name: "Samsung Galaxy Z Flip",
        brand: "Samsung",
        category: "Mobiles",
        price: 89999,
        oldPrice: 99999,
        discount: "10%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuIH_dAIrKFZYR392X_Oqub2GvqFyhCpqSNd5yAE-PbA&s=10"
    },
    {
        id: 7,
        name: "Vivo V40 Pro",
        brand: "Vivo",
        category: "Mobiles",
        price: 39999,
        oldPrice: 44999,
        discount: "11%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgqOF5bVRYnc5LG1kpCFBv6_aVlKtyMqZZTvQR3HiZXQ&s=10"
    },
    {
        id: 8,
        name: "Realme X7 Max 5G",
        brand: "Realme",
        category: "Mobiles",
        price: 21999,
        oldPrice: 34999,
        discount: "14%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR52UoYn5r8ayR7KY1gU8rcr3BBxwZFREkN342csZh9EA&s=10"
    },
    {
        id: 9,
        name: "Realme Buds Air 6",
        brand: "Realme",
        category: "Earbuds",
        price: 2999,
        oldPrice: 3999,
        discount: "25%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9qF4Wcg5ejkMS-o7wNfcVUVFefxqFMPQwwQKycQIkrw&s=10"
    },
    {
        id: 10,
        name: "OnePlus Buds 3",
        brand: "OnePlus",
        category: "Earbuds",
        price: 5499,
        oldPrice: 6499,
        discount: "15%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRecSDxJ-v90H8h-CYG-WpzvX6z71em80hEmpsvfovY8w&s"
    },
    {
        id: 11,
        name: "boAt Airdopes 141",
        brand: "boAt",
        category: "Earbuds",
        price: 999,
        oldPrice: 1999,
        discount: "35%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-0f8vsgQ8dIl_Iuqw6ApV9yHpFj8jUDcH0CtK6qLLg&s"
    },
    {
        id: 12,
        name: "Samsung Galaxy Watch 8",
        brand: "Samsung",
        category: "Smartwatches",
        price: 27999,
        oldPrice: 33999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEA_-fQa8BlqTytsQZ9rbB4RXyKOI83tx1xuNlU6x1SA&s=10"
    },
    {
        id: 13,
        name: "Noise ColorFit Pro",
        brand: "Noise",
        category: "Smartwatches",
        price: 2499,
        oldPrice: 3499,
        discount: "29%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsXYtuIHeZW7gRs61A0e8khJhRtUVExUAOuWMzjTp6_w&s=10"
    },
    {
        id: 14,
        name: "boAt Storm Smartwatch",
        brand: "boAt",
        category: "Smartwatches",
        price: 1999,
        oldPrice: 2999,
        discount: "33%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaA2zjpbOcErkCI59Is_fRaKl4hmQD9oyS_fiMBBhTWw&s=10"
    },
    {
        id: 15,
        name: "Redmi Power Bank 4i",
        brand: "Redmi",
        category: "Power Banks",
        price: 2499,
        oldPrice: 2999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHhMA6Y-ZjqXkBIdWDjgNf-rRcO95l6e8J2ZF2DA1_CA&s=10"
    },
    {
        id: 16,
        name: "Realme SuperDart Type-C ",
        brand: "Reamlme",
        category: "Chargers",
        price: 599,
        oldPrice: 799,
        discount: "25%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUnMV-tllSs5kxij1kduBJ7XKbbCz_uxnzT0gPcFhnAg&s=10"
    },
    {
        id: 17,
        name: "Apple AirPods MAX 2",
        brand: "Apple",
        category: "Headphones",
        price: 74999,
        oldPrice: 84999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdbGLBOPjA9wzTCV3j9ev1SqbnQrZ3IBg-Qv4fgx59Bw&s=100"
    },
    {
        id: 18,
        name: "JBL Go 4",
        brand: "JBL",
        category: "Speakers",
        price: 3499,
        oldPrice: 4499,
        discount: "22%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZMrWJPjP9rJgePO7qukHEhA0B-9rwWWdwNOT1vR-zJg&s=10"
    },
    {
        id: 19,
        name: "Realme Buds T310",
        brand: "Realme",
        category: "Earbuds",
        price: 1799,
        oldPrice: 2499,
        discount: "28%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXouCZMsn6TtD7UCVbzI_539XOw014mP7coT0feFWKzQ&s=10"
    }
];

// SMARTMOB - COMMON PRODUCT STORAGE

function getSmartMobProducts() {

    try {

        const savedProducts = JSON.parse(
            localStorage.getItem("mobiles")
        );

        if (Array.isArray(savedProducts)) {

            return savedProducts;

        }

    } catch (error) {

        console.warn("Unable to read saved products.");

    }

    const products = [...defaultMobiles];

    localStorage.setItem(
        "mobiles",
        JSON.stringify(products)
    );

    return products;

}