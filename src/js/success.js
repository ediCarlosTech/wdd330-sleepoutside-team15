import { loadheaderfooter, breadcrumb } from "./utils.mjs";

const h1 = document.querySelector("h1");

loadheaderfooter();
breadcrumb();

const orderSummary = JSON.parse(sessionStorage.getItem("so-last-order"));

if (orderSummary) {
    const subtotalEl = document.querySelector("#subtotal");
    const taxEl = document.querySelector("#tax");
    const shippingEl = document.querySelector("#shipping");
    const totalEl = document.querySelector("#orderTotal");

    if (subtotalEl) subtotalEl.textContent = `$${Number(orderSummary.subtotal).toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${Number(orderSummary.tax).toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${Number(orderSummary.shipping).toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${Number(orderSummary.orderTotal).toFixed(2)}`;
}

else if (h1) {
    h1.textContent = "No order placed yet";
}