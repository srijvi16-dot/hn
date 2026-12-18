// Central image configuration: replace only these paths to update the website.
const siteImages = {
  hero: "assets/images/hero.jpg",
  about: "assets/images/about.jpg",
  process1: "assets/images/process1.jpg",
  process2: "assets/images/process2.jpg",
  process3: "assets/images/process3.jpg",
  process4: "assets/images/gallery1.jpg",
  featured1: "assets/images/featured1.jpg",
  featured2: "assets/images/featured2.jpg",
  gallery1: "assets/images/gallery1.jpg",
  gallery2: "assets/images/gallery2.jpg",
  gallery3: "assets/images/gallery3.jpg",
  gallery4: "assets/images/gallery4.jpg?v=2",
  gallery5: "assets/images/featured2.jpg",
  offer: "assets/images/offer.jpg"
};

const productImages = [
  "assets/images/product1.jpg",
  "assets/images/product2.jpg?v=2",
  "assets/images/product3.jpg",
  "assets/images/product4.jpg",
  "assets/images/product5.jpg",
  "assets/images/product6.jpg",
  "assets/images/product7.jpg",
  "assets/images/product1.jpg"
];

const products = [
  {id:1,name:"Sundarbans Natural Honey",nameBn:"সুন্দরবন প্রাকৃতিক মধু",desc:"A rich forest honey with a deep, warm flavor.",descBn:"গভীর ও উষ্ণ স্বাদযুক্ত সমৃদ্ধ বন মধু।",price:1350,category:"forest",badge:"Best Seller",weight:"500g",rating:5},
  {id:2,name:"Mustard Flower Honey",nameBn:"সরিষা ফুলের মধু",desc:"Bright, golden and beautifully aromatic.",descBn:"উজ্জ্বল, সোনালী ও সুন্দর সুবাসযুক্ত।",price:780,category:"flower",badge:"Fresh",weight:"500g",rating:5},
  {id:3,name:"Litchi Flower Honey",nameBn:"লিচু ফুলের মধু",desc:"Delicate floral notes with a smooth finish.",descBn:"নরম ফুলের গন্ধ ও মসৃণ স্বাদ।",price:950,category:"flower",badge:"Popular",weight:"500g",rating:5},
  {id:4,name:"Black Seed Flower Honey",nameBn:"কালোজিরা ফুলের মধু",desc:"Distinct character from a unique blossom.",descBn:"অনন্য ফুলের গন্ধ ও স্বতন্ত্র চরিত্র।",price:1100,category:"flower",badge:"Premium",weight:"500g",rating:5},
  {id:5,name:"Multifloral Honey",nameBn:"বহুফুলের মধু",desc:"A balanced blend gathered from many blooms.",descBn:"বিভিন্ন ফুলের মধুর সুবিচারিত সমাহার।",price:650,category:"flower",badge:"",weight:"500g",rating:5},
  {id:6,name:"Raw Organic Honey",nameBn:"কাঁচা অর্গানিক মধু",desc:"Minimally processed and full of natural character.",descBn:"সর্বনিম্ন প্রক্রিয়াজাত ও স্বতন্ত্র প্রাকৃতিক স্বাদ।",price:1500,category:"organic",badge:"Organic",weight:"500g",rating:5},
  {id:7,name:"Forest Honey",nameBn:"বন মধু",desc:"Bold flavor with notes inspired by wild forests.",descBn:"বনভূমির অনুপ্রেরণায় গাঢ় স্বাদ।",price:1250,category:"forest",badge:"Wild",weight:"500g",rating:5},
  {id:8,name:"Acacia Honey",nameBn:"অ্যাকাসিয়া মধু",desc:"Clear, light and gently sweet with floral notes.",descBn:"স্বচ্ছ, हलকা ও নরম ফুলের স্বাদ।",price:980,category:"organic",badge:"",weight:"500g",rating:5}
];

const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

const applyImages = () => {
  $$("[data-image]").forEach(el => {
    const key = el.dataset.image;
    if (siteImages[key]) {
      if (el.tagName === "IMG") {
        el.onerror = () => { el.onerror = null; el.src = "assets/images/featured1.jpg"; };
        el.src = siteImages[key];
      }
      else el.style.backgroundImage = `url('${siteImages[key]}')`;
    }
  });
};

let language = localStorage.getItem("goldenHiveLanguage") || "en";
const setLanguage = lang => {
  language = lang;
  document.documentElement.lang = lang;
  document.body.classList.toggle("bn", lang === "bn");
  localStorage.setItem("goldenHiveLanguage", lang);
  $(".language-toggle span").textContent = lang === "en" ? "EN" : "BN";
  $$("[data-en][data-bn]").forEach(el => {
    const value = el.dataset[lang];
    if (value) el.innerHTML = value;
  });
  $$("[data-en-placeholder][data-bn-placeholder]").forEach(el => el.placeholder = el.dataset[`${lang}Placeholder`]);
  renderProducts();
  renderCart();
};

let theme = localStorage.getItem("goldenHiveTheme") || "light";
const setTheme = name => {
  theme = name;
  document.body.classList.toggle("dark", name === "dark");
  $(".theme-toggle i").className = name === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  localStorage.setItem("goldenHiveTheme", name);
};

const renderProducts = () => {
  const grid = $("#productGrid");
  if (!grid) return;
  grid.innerHTML = products.map((product, index) => `
    <article class="product-card reveal" data-category="${product.category}" data-id="${product.id}">
      <div class="product-image">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <button class="wishlist" type="button" aria-label="${language === "bn" ? "পছন্দ তালিকা" : "Add to wishlist"}"><i class="fa-regular fa-heart"></i></button>
        <img src="${productImages[index]}" alt="${language === "bn" ? product.nameBn : product.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/featured1.jpg'">
      </div>
      <div class="product-info">
        <h3>${language === "bn" ? product.nameBn : product.name}</h3>
        <p class="desc">${language === "bn" ? product.descBn : product.desc}</p>
        <div class="product-meta"><strong>৳${product.price.toLocaleString("en-BD")}</strong><div class="weights"><button class="${product.weight==="250g"?"active":""}" data-weight="250g">250g</button><button class="${product.weight==="500g"?"active":""}" data-weight="500g">500g</button><button class="${product.weight==="1kg"?"active":""}" data-weight="1kg">1kg</button></div></div>
        <div class="stars">★★★★★</div>
        <div class="product-actions"><button class="btn btn-primary add-cart" data-id="${product.id}">${language === "bn" ? "কার্টে দিন" : "Add to Cart"}</button><button class="quick-view" data-id="${product.id}" aria-label="Quick view"><i class="fa-solid fa-eye"></i></button></div>
      </div>
    </article>`).join("");
  observeReveal();
};

let cart = JSON.parse(localStorage.getItem("goldenHiveCart") || "[]");
cart.forEach(item => {
  if (item.id === 2) item.image = productImages[1];
});
const saveCart = () => { localStorage.setItem("goldenHiveCart", JSON.stringify(cart)); renderCart(); };
const cartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

const addToCart = (id, weight="500g") => {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const key = `${product.id}-${weight}`;
  const existing = cart.find(item => item.key === key);
  if (existing) existing.quantity++;
  else cart.push({key,id:product.id,name:language==="bn"?product.nameBn:product.name,price:product.price,weight,quantity:1,image:productImages[product.id-1]});
  saveCart();
  openCart();
};

const renderCart = () => {
  $(".cart-count").textContent = cartCount();
  const items = $(".cart-items");
  if (!cart.length) {
    items.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-basket-shopping"></i><p>${language==="bn"?"আপনার কার্ট খালি":"Your cart is empty"}</p></div>`;
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-item" data-key="${item.key}">
        <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='assets/images/featured1.jpg'">
        <div><h4>${item.name}</h4><small>${item.weight} · ৳${item.price.toLocaleString("en-BD")}</small><div class="cart-item-controls"><button class="qty-minus" aria-label="Decrease">−</button><span>${item.quantity}</span><button class="qty-plus" aria-label="Increase">+</button></div></div>
        <button class="cart-remove" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
      </div>`).join("");
  }
  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  $(".subtotal strong").textContent = `৳${subtotal.toLocaleString("en-BD")}`;
};

const openCart = () => { $(".cart-drawer").classList.add("open"); $(".cart-overlay").classList.add("open"); $(".cart-drawer").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; };
const closeCart = () => { $(".cart-drawer").classList.remove("open"); $(".cart-overlay").classList.remove("open"); $(".cart-drawer").setAttribute("aria-hidden","true"); document.body.style.overflow=""; };

const observeReveal = () => {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), {threshold:.12});
  $$(".reveal").forEach(el => observer.observe(el));
};

document.addEventListener("DOMContentLoaded", () => {
  applyImages();
  setTheme(theme);
  setLanguage(language);
  observeReveal();
  setTimeout(() => $(".page-loader").classList.add("done"), 350);

  $(".menu-toggle").addEventListener("click", e => {
    const open = $(".nav-links").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  $$(".nav-links a").forEach(link => link.addEventListener("click", () => $(".nav-links").classList.remove("open")));

  $(".language-toggle").addEventListener("click", () => setLanguage(language === "en" ? "bn" : "en"));
  $(".theme-toggle").addEventListener("click", () => setTheme(theme === "light" ? "dark" : "light"));
  $(".cart-toggle").addEventListener("click", openCart);
  $(".cart-close").addEventListener("click", closeCart);
  $(".cart-overlay").addEventListener("click", closeCart);

  document.addEventListener("click", e => {
    const cartButton = e.target.closest(".add-cart");
    if (cartButton) {
      const card = cartButton.closest(".product-card");
      const weight = $(".weights button.active", card)?.dataset.weight || "500g";
      addToCart(cartButton.dataset.id, weight);
    }
    const featured = e.target.closest(".add-featured");
    if (featured) addToCart(featured.dataset.id);
    const quick = e.target.closest(".quick-view");
    if (quick) openQuickView(Number(quick.dataset.id));
    const wishlist = e.target.closest(".wishlist");
    if (wishlist) { wishlist.classList.toggle("active"); wishlist.querySelector("i").className = wishlist.classList.contains("active")?"fa-solid fa-heart":"fa-regular fa-heart"; }
    const weightButton = e.target.closest(".weights button");
    if (weightButton) { $$(".weights button", weightButton.closest(".weights")).forEach(b => b.classList.remove("active")); weightButton.classList.add("active"); }
  });

  $(".cart-items").addEventListener("click", e => {
    const itemEl = e.target.closest(".cart-item");
    if (!itemEl) return;
    const item = cart.find(i => i.key === itemEl.dataset.key);
    if (!item) return;
    if (e.target.closest(".qty-plus")) item.quantity++;
    if (e.target.closest(".qty-minus")) item.quantity = Math.max(1,item.quantity-1);
    if (e.target.closest(".cart-remove")) cart = cart.filter(i => i.key !== item.key);
    saveCart();
  });

  $$(".filter-btn").forEach(button => button.addEventListener("click", () => {
    $$(".filter-btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    $$(".product-card").forEach(card => card.style.display = button.dataset.filter==="all" || card.dataset.category===button.dataset.filter ? "" : "none");
  }));

  $$(".faq-item button").forEach(button => button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", open);
  }));

  $$(".gallery-item").forEach(item => item.addEventListener("click", () => {
    const key = item.dataset.gallery;
    $(".lightbox img").src = siteImages[key];
    $(".lightbox").classList.add("open");
    $(".lightbox").setAttribute("aria-hidden","false");
  }));
  $(".lightbox button").addEventListener("click", () => $(".lightbox").classList.remove("open"));
  $(".lightbox").addEventListener("click", e => { if(e.target === e.currentTarget) e.currentTarget.classList.remove("open"); });

  $(".modal-close").addEventListener("click", closeModal);
  $("#quickView").addEventListener("click", e => { if(e.target === e.currentTarget) closeModal(); });

  $(".newsletter-form").addEventListener("submit", e => {
    e.preventDefault();
    const input = $("#newsletterEmail");
    const message = $(".newsletter-inner>.form-message");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      message.textContent = language==="bn"?"একটি বৈধ ইমেইল দিন।":"Please enter a valid email.";
      message.className="form-message error";
    } else {
      message.textContent = language==="bn"?"ধন্যবাদ! আপনি সাবস্ক্রাইব করেছেন।":"Thank you! You have subscribed.";
      message.className="form-message success";
      e.currentTarget.reset();
    }
  });
  $(".contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const message = $(".contact-form .form-message");
    if (!e.currentTarget.checkValidity()) {
      message.textContent = language==="bn"?"সব আবশ্যক ক্ষেত্র পূরণ করুন।":"Please complete all required fields.";
      message.className="form-message error";
    } else {
      message.textContent = language==="bn"?"ধন্যবাদ! আপনার বার্তা পাওয়া গেছে।":"Thank you! Your message has been received.";
      message.className="form-message success";
      e.currentTarget.reset();
    }
  });

  $(".checkout-btn").addEventListener("click", () => {
    alert(language==="bn"?"ডেমো চেকআউট: প্রকৃত অর্থ প্রদান সক্রিয় নয়।":"Demo checkout: no real payment is processed.");
  });

  const dots = $$(".slider-dots button");
  const testimonials = $$(".testimonial");
  let slide = 0;
  const showSlide = index => {
    testimonials.forEach((item,i)=>item.classList.toggle("active",i===index));
    dots.forEach((dot,i)=>dot.classList.toggle("active",i===index));
  };
  dots.forEach((dot,index)=>dot.addEventListener("click",()=>{slide=index;showSlide(slide)}));
  setInterval(()=>{slide=(slide+1)%testimonials.length;showSlide(slide)},5000);

  const offerEnd = Date.now() + (2*24*60*60*1000)+(18*60*60*1000)+(45*60*1000);
  setInterval(()=> {
    let remaining=Math.max(0,offerEnd-Date.now());
    const days=Math.floor(remaining/86400000); remaining%=86400000;
    const hours=Math.floor(remaining/3600000); remaining%=3600000;
    const minutes=Math.floor(remaining/60000); remaining%=60000;
    const seconds=Math.floor(remaining/1000);
    $("#days").textContent=String(days).padStart(2,"0"); $("#hours").textContent=String(hours).padStart(2,"0");
    $("#minutes").textContent=String(minutes).padStart(2,"0"); $("#seconds").textContent=String(seconds).padStart(2,"0");
  },1000);

  window.addEventListener("scroll",()=> {
    $(".header").classList.toggle("scrolled",window.scrollY>30);
    $(".back-top").classList.toggle("show",window.scrollY>600);
  });
  $(".back-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
});

function openQuickView(id) {
  const product = products.find(item=>item.id===id);
  if (!product) return;
  $("#quickViewContent").innerHTML=`<div class="quick-grid"><img src="${productImages[id-1]}" alt="${language==="bn"?product.nameBn:product.name}" onerror="this.onerror=null;this.src='assets/images/featured1.jpg'"><div><span class="category">${language==="bn"?"মধু সংগ্রহ":"Honey Collection"}</span><h2>${language==="bn"?product.nameBn:product.name}</h2><div class="stars">★★★★★</div><p>${language==="bn"?product.descBn:product.desc}</p><strong>৳${product.price.toLocaleString("en-BD")}</strong><br><br><button class="btn btn-primary modal-add" data-id="${id}">${language==="bn"?"কার্টে দিন":"Add to Cart"}</button></div></div>`;
  $("#quickView").classList.add("open");
  $("#quickView").setAttribute("aria-hidden","false");
  $(".modal-add").addEventListener("click",()=>{addToCart(id);closeModal();});
}
function closeModal(){ $("#quickView").classList.remove("open"); $("#quickView").setAttribute("aria-hidden","true"); }