
const SMARTMOB_COUPON_KEY = "smartmobCoupons";

const DEFAULT_SMARTMOB_COUPONS = {
    WELCOME10: {
        code: "WELCOME10",
        type: "percentage",
        discount: 10,
        minimumPurchase: 1000,
        maximumDiscount: 500,
        expiryDate: "",
        enabled: true
    },
    SMART20: {
        code: "SMART20",
        type: "percentage",
        discount: 20,
        minimumPurchase: 5000,
        maximumDiscount: 1000,
        expiryDate: "",
        enabled: true
    },
    FLAT500: {
        code: "FLAT500",
        type: "flat",
        discount: 500,
        minimumPurchase: 3000,
        maximumDiscount: 500,
        expiryDate: "",
        enabled: true
    }
};

function getSmartMobCoupons() {
    const savedCoupons = localStorage.getItem(SMARTMOB_COUPON_KEY);

    if (savedCoupons === null) {
        localStorage.setItem(
            SMARTMOB_COUPON_KEY,
            JSON.stringify(DEFAULT_SMARTMOB_COUPONS)
        );

        return { ...DEFAULT_SMARTMOB_COUPONS };
    }

    try {
        const coupons = JSON.parse(savedCoupons);

        return coupons && typeof coupons === "object" && !Array.isArray(coupons)
            ? coupons
            : {};
    } catch (error) {
        return {};
    }
}

function saveSmartMobCoupons(coupons) {
    localStorage.setItem(
        SMARTMOB_COUPON_KEY,
        JSON.stringify(coupons)
    );
}
