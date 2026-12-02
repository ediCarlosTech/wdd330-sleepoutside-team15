import{r,i as c}from"./utils-Dj8M0H-Y.js";function d(t){const i=t.FinalPrice<t.SuggestedRetailPrice,a=i?(t.SuggestedRetailPrice-t.FinalPrice).toFixed(2):0,e=i?`<span class="discount-badge"> Save $${a}</span>`:"",s=i?`<p class="product-card__price">
     <span class="original-price">$${t.SuggestedRetailPrice.toFixed(2)}</span>
     $${t.FinalPrice.toFixed(2)}
     </p>
     `:`<p class="product-card__price">$${t.FinalPrice.toFixed(2)}</p>`;return`<li class="product-card">
    <a href="/product_pages/?product=${t.Id}&category=${t.Category}">
      ${e}
      ${c(t)}
      <h3 class="card__brand">${t.Brand.Name}</h3>
      <h2 class="card__name">${t.NameWithoutBrand}</h2>
      ${s}
    </a>

    <button class="quick-view" data-id="${t.Id}">
      Quick View
    </button>
  </li>`}class l{constructor(i,a,e,s=!1){this.category=i,this.dataSource=a,this.listElement=e,this.criteria=s}async init(){let i=[];this.criteria===!0?i=this.dataSource:i=await this.dataSource.getData(this.category),this.originalProducts=[...i],this.products=[...i],this.renderList(this.products)}sortProducts(i){i==="default"&&(this.products=[...this.originalProducts]),i==="price-asc"&&this.products.sort((a,e)=>a.FinalPrice-e.FinalPrice),i==="price-desc"&&this.products.sort((a,e)=>e.FinalPrice-a.FinalPrice),i==="name-asc"&&this.products.sort((a,e)=>a.NameWithoutBrand.localeCompare(e.NameWithoutBrand)),i==="name-desc"&&this.products.sort((a,e)=>e.NameWithoutBrand.localeCompare(a.NameWithoutBrand)),this.renderList(this.products)}renderList(i){r(d,this.listElement,i,"afterbegin",!0)}}export{l as P};
