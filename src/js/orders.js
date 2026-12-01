import { loadheaderfooter } from "./utils.mjs";

loadheaderfooter();
const token = sessionStorage.getItem("token");
const url = "https://wdd330-backend-osp8.onrender.com/orders";


async function getOrders() {
    try {
        const res = await fetch(url, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
            sessionStorage.removeItem("token");
            window.location.assign("../login/index.html");
            return
        }

        else if (res.ok) {
            const orders = await res.json();
            return orders;
        }

        else {
            const error = await res.json();
            throw new Error(error.message || "Failed to fetch orders");
        }
    }

    catch (error) {
        throw error;
    }

}

const ordersContainer = document.querySelector("#orders-list");

function renderOrders(orders) {
    if (!ordersContainer) return;

    if (!Array.isArray(orders) || orders.length === 0) {
        ordersContainer.innerHTML = "<p>No orders found.</p>";
        return;
    }

    ordersContainer.innerHTML = orders.map((order) =>
        `
            <article class="order-card">
                <h3>Order #${order.id ?? "N/A"}</h3>
                <p>Status: ${order.status ?? "Pending"}</p>
                <p>Total: $${order.total ?? order.orderTotal ?? "0.00"}</p>
            </article>
        `
        ).join("");
}

if (!token) {
    window.location.assign("../login/index.html");
}

else {
    try {
        let orders = await getOrders();
        renderOrders(orders);
    }

    catch (error) {
        console.error("Failed to get orders' data:", error);
        if (ordersContainer) {
            ordersContainer.innerHTML = `<p class="error">${error.message || "Unable to load orders right now."}</p>`;
        }
    }
    
}
