const CART_KEY = "pase_cart";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch(e){return []}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart))}
function addToCart(name,price){const cart=getCart();const found=cart.find(p=>p.name===name);if(found)found.qty++;else cart.push({name,price,qty:1});saveCart(cart);alert(name+" se agregó al carrito.");updateCartCount()}
function updateCartCount(){const el=document.getElementById("cart-count");if(el)el.textContent=getCart().reduce((n,p)=>n+p.qty,0)}
function renderCart(){const box=document.getElementById("cart-items");if(!box)return;const cart=getCart();if(!cart.length){box.innerHTML='<p class="muted">Tu carrito está vacío. Visita productos para agregar artículos.</p>';return}box.innerHTML=cart.map((p,i)=>`<div class="cart-row"><span>${p.name} × ${p.qty}</span><strong>$${(p.price*p.qty).toFixed(2)}</strong><button onclick="removeItem(${i})">Eliminar</button></div>`).join("");const total=cart.reduce((n,p)=>n+p.price*p.qty,0);document.getElementById("subtotal").textContent="$"+total.toFixed(2);document.getElementById("total").textContent="$"+total.toFixed(2)}
function removeItem(i){const cart=getCart();cart.splice(i,1);saveCart(cart);renderCart();updateCartCount()}
function checkoutDemo(){if(!getCart().length){alert("Tu carrito está vacío.");return}alert("Esta es una demostración. Para aceptar pagos reales se necesita integrar una pasarela de pago y un backend seguro.");}
function loginDemo(e){e.preventDefault();const user=document.getElementById("user").value.trim();const pass=document.getElementById("password").value;const msg=document.getElementById("login-message");if(user==="admin"&&pass==="pase2026"){sessionStorage.setItem("pase_admin","1");window.location.href="dashboard.html"}else{msg.textContent="Usuario o contraseña incorrectos."}}
function logoutDemo(){sessionStorage.removeItem("pase_admin");window.location.href="acceso.html"}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderCart();if(location.pathname.endsWith("dashboard.html")&&sessionStorage.getItem("pase_admin")!=="1"){location.href="acceso.html"}});
