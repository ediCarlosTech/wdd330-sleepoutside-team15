/**
 * @jest-environment jsdom
 */
import ProductDetails from "../js/ProductDetails.mjs";

function renderProductPrice(productData) {
  document.body.innerHTML = `
    <section class="product-detail">
      <h3 id="productBrand"></h3>
      <h2 id="productName"></h2>
      <div id="prod-image"></div>
      <p id="productPrice"></p>
      <div id="productColor"></div>
      <p id="productDesc"></p>
      <button id="addToCart"></button>
    </section>
  `;

  const details = new ProductDetails(productData.Id, {});
  details.product = productData;
  details.renderProductDetails();

  return document.getElementById("productPrice");
}

const product = {
  Id: "test-product",
  Name: "Test Brand Test Product",
  NameWithoutBrand: "Test Product",
  Brand: { Name: "Test Brand" },
  FinalPrice: 75,
  SuggestedRetailPrice: 100,
  Images: { PrimaryMedium: "/test.jpg" },
  Colors: [],
  DescriptionHtmlSimple: "Test description",
};

test("shows the original price and savings for discounted products", () => {
  const price = renderProductPrice(product);

  expect(price.querySelector("span").textContent).toBe("$75.00");
  expect(price.querySelector("del").textContent).toBe("$100.00");
  expect(price.querySelector(".discount-badge").textContent).toBe("Save $25.00");
});

test("does not show a discount indicator when prices are equal", () => {
  const price = renderProductPrice({
    ...product,
    SuggestedRetailPrice: product.FinalPrice,
  });

  expect(price.textContent).toBe("$75.00");
  expect(price.querySelector("del")).toBeNull();
  expect(price.querySelector(".discount-badge")).toBeNull();
});
