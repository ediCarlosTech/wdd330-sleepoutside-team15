import{g as o,u as i,r as l,s as d,i as u,l as h,b as y}from"./utils-Dj8M0H-Y.js";const m=99;function C(e){const t=e.qty||1;return`<li class="cart-card divider">
  <button class="cart-card__remove" data-id="${e.Id}" data-action="remove" aria-label="Remove ${e.Name}">X</button>
  <a href="#" class="cart-card__image">
    ${u(e)}
  </a>
  <a href="#">
    <h2 class="card__name">${e.Name}</h2>
  </a>
  <p class="cart-card__color">${e.Colors[0].ColorName}</p>
  <div class="cart-card__quantity">
    <button class="cart-card__qty-btn" data-id="${e.Id}" data-action="decrease" aria-label="Decrease quantity">-</button>
    <span>${t}</span>
    <button class="cart-card__qty-btn" data-id="${e.Id}" data-action="increase" aria-label="Increase quantity">+</button>
  </div>
  <p class="cart-card__price">$${(e.FinalPrice*t).toFixed(2)}</p>
</li>`}class b{constructor(t,a){this.key=t,this.listElement=a}init(){this.listElement.addEventListener("click",t=>{const a=t.target.closest("button[data-action]");a&&this.updateCart(a.dataset.id,a.dataset.action)}),this.renderCartContents()}getCart(){let t=o(this.key)||[];return Array.isArray(t)||(t=[t]),t}getCartTotal(t){return t.reduce((s,r)=>s+r.FinalPrice*(r.qty||1),0).toFixed(2)}renderCartContents(){const t=this.getCart(),a=document.querySelector(".cart-footer");if(i(),t.length===0){this.listElement.innerHTML="<li>Your cart is empty.</li>",a.classList.add("hide");return}l(C,this.listElement,t,"afterbegin",!0),a.classList.remove("hide"),document.querySelector(".cart-total").textContent=`Total: $${this.getCartTotal(t)}`}updateCart(t,a){let s=this.getCart();const r=s.find(c=>c.Id===t);if(!r)return;const n=r.qty||1;a==="increase"?r.qty=Math.min(n+1,m):a==="decrease"&&(r.qty=n-1),(a==="remove"||r.qty<1)&&(s=s.filter(c=>c.Id!==t)),d(this.key,s),this.renderCartContents()}}h();const p=document.querySelector(".product-list"),q=new b("so-cart",p);q.init();const _=document.querySelectorAll(".cart-card");y(_.length);
