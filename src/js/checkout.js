import { loadheaderfooter, breadcrumb } from "./utils.mjs";
import CheckoutProcess from "./CheckoutProcess.mjs";

// Load header and footer
loadheaderfooter();

// add the breadcrumb below the header
breadcrumb();

// Initialize checkout
const checkout = new CheckoutProcess("so-cart", "#order-summary");

checkout.init();

// Calculate totals when ZIP code changes
const zipInput = document.querySelector("#zip");

zipInput.addEventListener("change", () => {
  checkout.calculateOrderTotal();
});

const alertContainer = document.querySelector("#checkout-alerts");

function clearAlerts() {
  if (!alertContainer) return;
  alertContainer.innerHTML = "";
  alertContainer.classList.add("hide");
}

function showAlerts(messages) {
  if (!alertContainer) return;
  const list = Array.isArray(messages) ? messages : [messages];
  alertContainer.innerHTML = list.map((msg) => `<p>${msg}</p>`).join("");
  alertContainer.classList.remove("hide");
}

async function showServerError(error) {
  let message = "Unable to place order. Please check your details and try again"
  if (error && error.message && error.message.json) {
    try {
      const errorData = await error.message.json();
      let combined = "";

      for (const key in errorData) {
        if (errorData[key]) {
          combined += errorData[key] + " ";
        }
      }

      if (combined.trim() !== "") {
        message = combined.trim();
      }

    } catch (parsedError) {
      
    }

    showAlerts(message);
  }

}


// Get checkout form
const checkoutForm = document.querySelector("#checkoutForm");

// Handle form submission
checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearAlerts();

  if (!checkoutForm.reportValidity()) {
    return;
  }

  try {
    const response = await checkout.checkout(checkoutForm);

    // save summary orde with sessionstorage to display it on success page
    const orderSummary = {
      subtotal: checkout.itemTotal,
      tax: checkout.tax,
      shipping: checkout.shipping,
      orderTotal: checkout.orderTotal,
      orderDate: new Date().toISOString(),
    };
    sessionStorage.setItem("so-last-order", JSON.stringify(orderSummary));


    localStorage.removeItem("so-cart");
    window.location.href = "../checkout/success.html";
  } catch (error) {
    console.error("Checkout request failed:", error);
    await showServerError(error);
  }
});
