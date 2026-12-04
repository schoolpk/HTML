// Nạp sản phẩm từ images/products.js vào localStorage khi file có phiên bản mới.
(function () {
    try {
        if (typeof CHANGSPA_SEED === "undefined" || !Array.isArray(CHANGSPA_SEED.products)) { return; }
        if (CHANGSPA_SEED.version === "0") { return; }
        if (localStorage.getItem("changSpaSeedVersion") === String(CHANGSPA_SEED.version)) { return; }
        localStorage.setItem("changSpaProducts", JSON.stringify(CHANGSPA_SEED.products));
        localStorage.setItem("changSpaSeedVersion", String(CHANGSPA_SEED.version));
    } catch (error) { }
})();
