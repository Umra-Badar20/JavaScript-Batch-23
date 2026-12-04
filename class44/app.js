var allProducts = {
    beautyProducts: {
        skinCare: {
            ponds: {
                lotion: {
                    name: "Pond's Triple Vitamin Moisturising Lotion",
                    price: 300,
                    description: "Pond’s Triple Vitamin Silky Smooth Skin Moisturising Lotion is enriched with Vitamins B3, E, and C to deeply nourish and soften dry skin for a smooth, radiant glow.",
                    src: "https://media.naheed.pk/catalog/product/cache/ff36c7bc52e2e5dbc63cd67fba513679/i/u/iu1045159-1.jpg"
                },
                "face wash": {
                    name: "Pond's Bright Miracle Ultimate Clarity Facial Foam",
                    price: 900,
                    description: "Pond’s Bright Miracle Ultimate Clarity Facial Foam is formulated with Niasorcinol to cleanse deeply, reduce dark spots, and boost skin brightness and nourishment.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvIeIez46MlnzIRl7pHARK8Y2YaUlVQck1f67Lg_4I8U9cOFK928UXYeKS&s=10"
                },
                "vanishing cream": {
                    name: "Pond's Lasting Oil Control Vanishing Cream",
                    price: 700,
                    description: "Pond's Lasting Oil Control Vanishing Cream is a lightweight, mattifying daily moisturizer tailored for normal to oily skin to control excess shine and keep skin fresh.",
                    src: "https://incidecoder-content.storage.googleapis.com/907ce30a-0190-48cf-a8c6-30b369e880c1/products/ponds-lasting-oil-control-vanishing-cream/ponds-lasting-oil-control-vanishing-cream_front_photo_original.jpeg"
                },
                sunscreen: {
                    name: "Pond's Sun Miracle Protect & Bright SPF 55 Light Sunscreen",
                    price: 300,
                    description: "Pond's Sun Miracle Protect & Bright Light Sunscreen features SPF 55 PA++ and Niacinamide to shield against UV rays while brightening skin with a non-greasy finish.",
                    src: "https://www.ustore.lk/cdn/shop/files/1730867750_5277_1200x1200.png?v=1772758024"
                }
            },
            vaseline: {
                lotion: {
                    name: "Vaseline Intensive Care Cocoa Glow Body Lotion",
                    price: 650,
                    description: "Vaseline Intensive Care Cocoa Glow Body Lotion is formulated with pure cocoa butter and micro-droplets of Vaseline Jelly to restore dry, dull skin and leave a natural glow.",
                    src: "https://dwatsoncosmetics.pk/cdn/shop/files/vaseline-indo-body-lotion-100ml-cocoa-glow.jpg"
                },
                "petroleum jelly": {
                    name: "Vaseline Original Pure Skin Jelly",
                    price: 350,
                    description: "Vaseline Original Pure Skin Jelly is a triple-purified moisturizing balm that locks in moisture to protect and heal dry, chapped skin and minor cuts.",
                    src: "https://www.ishopping.pk/media/catalog/product/cache/a061859b1d020a6b2a59d7edb499a3da/d/q/dqv1-4224.jpg"
                }
            },
            nivea: {
                cream: {
                    name: "Nivea Soft Light Moisturising Cream",
                    price: 850,
                    description: "Nivea Soft is a refreshing, fast-absorbing moisturizing cream enriched with Jojoba Oil and Vitamin E for soft, supple skin on the face, hands, and body.",
                    src: "https://cdn.shopify.com/s/files/1/1857/6931/products/5PzJZHvod7_640x640.jpg.webp?v=1762297590"
                },
                "body lotion": {
                    name: "Nivea Express Hydration Body Lotion",
                    price: 950,
                    description: "Nivea Express Hydration Body Lotion features sea minerals and Hydra IQ technology to deliver 48-hour non-greasy moisture for normal to dry skin.",
                    src: "https://media.myaster.com/images/products/1007730/nivea-express-hydration-body-lotion-250-ml/1007730_1new.jpg"
                }
            },
            "saeed ghani": {
                "face wash": {
                    name: "Saeed Ghani Tea Tree & Neem Face Wash",
                    price: 450,
                    description: "Saeed Ghani Tea Tree & Neem Face Wash gently removes excess oil and impurities to help combat acne, blemishes, and breakouts naturally.",
                    src: "https://saeedghani.pk/cdn/shop/files/FW_Images__0000_Group_1_copy_grande.webp?v=1776683656"
                },
                "rose water": {
                    name: "Saeed Ghani Pure Rose Water Spray",
                    price: 300,
                    description: "Saeed Ghani Pure Rose Water acts as a natural facial toner that hydrates, refreshes, and tightens pores for a revitalized complexion.",
                    src: "https://www.shopaholic.pk/cdn/shop/files/Rose-Warer-Premium.jpg?v=1744249945"
                }
            }
        },

        hairCare: {
            sunsilk: {
                shampoo: {
                    name: "Sunsilk Thick & Long Shampoo",
                    price: 650,
                    description: "Sunsilk Thick & Long Shampoo is enriched with Biotin and Aloe Vera to nourish hair from root to tip, giving it visible volume and healthy bounce.",
                    src: "https://www.dsmonline.pk/media/catalog/product/cache/e626209f6586797a49e0d0a395e17e33/1/2/123123.png"
                },
                conditioner: {
                    name: "Sunsilk Stunning Black Shine Conditioner",
                    price: 680,
                    description: "Sunsilk Stunning Black Shine Conditioner is infused with Amla Pearl Complex to moisturize dull hair and restore natural shine.",
                    src: "https://cdn.pixelbin.io/v2/plain-cake-860195/netmed/wrkr/products/assets/item/free/original/3tCcWwSKhV-sunsilk_stunning_black_shine_conditioner_180_ml_859668_0_0.jpg"
                }
            },
            pantene: {
                shampoo: {
                    name: "Pantene Pro-V Hair Fall Control Shampoo",
                    price: 750,
                    description: "Pantene Pro-V Hair Fall Control Shampoo strengthens hair from root to tip to reduce hair fall caused by breakage.",
                    src: "https://pictures.grocerapps.com/original/grocerapp-pantene-shampoo-hair-fall-control-5e6c5e13a4153.jpeg"
                },
                conditioner: {
                    name: "Pantene Pro-V Silky Smooth Care Conditioner",
                    price: 750,
                    description: "Pantene Pro-V Silky Smooth Care Conditioner locks in moisture to tame frizz and leave hair soft, manageable, and shiny.",
                    src: "https://salonmy.com/produk/pantene/625194_pantene_silky_smooth_conditioner_335ml.jpg"
                }
            },
            "saeed ghani": {
                "hair oil": {
                    name: "Saeed Ghani Mughziat Herbal Hair Oil",
                    price: 550,
                    description: "Saeed Ghani Mughziat Hair Oil combines almond, coconut, and herbal extracts to strengthen hair roots, reduce hair fall, and promote healthy growth.",
                    src: "https://sale.sensatotrade.com/media/thumbnails/products/mughziat-hair-oil/mughziat-hair-oil-2_thumbnail_1024.webp"
                }
            }
        },

        nailCare: {
            luscious: {
                "nail polish": {
                    name: "Luscious Super Stay Nail Enamel",
                    price: 400,
                    description: "Luscious Super Stay Nail Enamel delivers high-gloss, chip-resistant color with a smooth, quick-drying formula.",
                    src: "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/1/1/1192982-1.jpg"
                }
            },
            medora: {
                "nail polish": {
                    name: "Medora Classic Nail Enamel",
                    price: 250,
                    description: "Medora Classic Nail Enamel offers vibrant, everyday shades with smooth application and quick drying.",
                    src: "https://rozzana.pk/cdn/shop/products/MedoraNailEnamel335_2048x2048.jpg?v=1676278891"
                },
                "nail polish remover": {
                    name: "Medora Acetone-Free Nail Polish Remover",
                    price: 250,
                    description: "Medora Nail Polish Remover gently wipes away nail color without drying out nails or cuticles.",
                    src: "https://alfatah.pk/cdn/shop/files/2000002100072_1.jpg?v=1703333520"
                }
            },
            eveline: {
                "cuticle oil": {
                    name: "Eveline Nail Therapy Cuticle & Nail Oil",
                    price: 850,
                    description: "Eveline Nail Therapy Cuticle Oil nourishes brittle nails and softens dry cuticles with concentrated vitamins and natural oils.",
                    src: "https://www.evelinecosmetics.ro/uploads/products/image_details/nto.jpg"
                }
            }
        },

        cosmetics: {
            medora: {
                lipstick: {
                    name: "Medora Matte Lipstick",
                    price: 350,
                    description: "Medora Matte Lipstick offers rich, long-lasting pigment with a velvety matte finish that glides smoothly onto lips.",
                    src: "https://nuvari.pk/cdn/shop/files/201.gif?v=1753364215&width=600"
                }
            },
            maybelline: {
                foundation: {
                    name: "Maybelline Fit Me Matte + Poreless Liquid Foundation",
                    price: 2400,
                    description: "Maybelline Fit Me Matte + Poreless Foundation blurs pores and controls shine for a natural, seamless matte finish tailored for normal to oily skin.",
                    src: "https://cdn.mos.cms.futurecdn.net/whowhatwear/posts/287670/best-drugstore-foundations-for-oily-skin-287670-1591808419699-main.jpg"
                },
                concealer: {
                    name: "Maybelline Instant Age Rewind Eraser Concealer",
                    price: 2100,
                    description: "Maybelline Instant Age Rewind Concealer brightens under-eye circles and covers blemishes with a crease-resistant formula.",
                    src: "https://avobeauty.mx/cdn/shop/products/MAYBELLINE_122_SAND_2048x2048.png?v=1645120470"
                }
            },
            essence: {
                mascara: {
                    name: "Essence Lash Princess False Lash Effect Mascara",
                    price: 1350,
                    description: "Essence Lash Princess Mascara features a conic fiber brush that adds dramatic volume and sculpted length without clumping.",
                    src: "https://i8.amplience.net/i/Cosnova/5309159?fmt=auto&h=706&poi=%7B%24this.metadata.pointOfInterest.x%7D%2C%7B%24this.metadata.pointOfInterest.y%7D%2C%7B%24this.metadata.pointOfInterest.w%7D%2C%7B%24this.metadata.pointOfInterest.h%7D&scaleFit=poi&sm=c&w=706"
                }
            }
        }
    },

    homeAppliances: {
        kitchenAppliances: {
            dawlance: {
                "electric kettle": {
                    name: "Dawlance Stainless Steel Electric Kettle",
                    price: 5500,
                    description: "Dawlance Electric Kettle features a 1.7-liter capacity, rapid boil technology, and automatic shut-off protection for safe and quick boiling.",
                    src: "https://www.wavesplus.pk/cdn/shop/products/KettleSilver_2048x.jpg?v=1749882839"
                },
                "microwave oven": {
                    name: "Dawlance Solo Microwave Oven 20L",
                    price: 24500,
                    description: "Dawlance Solo Microwave Oven features 5 power levels, quick defrost settings, and an easy-to-clean interior for everyday heating and cooking.",
                    src: "https://img.drz.lazcdn.com/static/pk/p/375c875365b213dd715e06cbb77cccd2.jpg_720x720q80.jpg"
                }
            },
            westpoint: {
                blender: {
                    name: "Westpoint 2-in-1 Juicer Blender & Grinder",
                    price: 8900,
                    description: "Westpoint 2-in-1 Blender features stainless steel blades, a 1.5-liter unbreakable jar, and a dry mill attachment for smoothies, shakes, and spices.",
                    src: "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/1/2/1223523-1.jpg"
                },
                toaster: {
                    name: "Westpoint 2-Slice Pop-Up Toaster",
                    price: 5200,
                    description: "Westpoint 2-Slice Toaster offers variable browning control, a removable crumb tray, and cool-touch housing for quick breakfast prep.",
                    src: "https://www.westpoint.pk/cdn/shop/products/WF2538-01_1000x.jpg?v=1756725031"
                }
            }
        },

        garmentCare: {
            philips: {
                "steam iron": {
                    name: "Philips EasySpeed Steam Iron",
                    price: 7800,
                    description: "Philips EasySpeed Steam Iron comes with a non-stick soleplate and continuous steam output to effortlessly remove tough creases from all fabrics.",
                    src: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/eGOEjlmBgY-philips-easyspeed-gc1028-20-steam-iron-white-blue-491213540-1-1200wx1200h.jpeg"
                }
            },
            national: {
                "dry iron": {
                    name: "National Heavy Weight Automatic Dry Iron",
                    price: 4500,
                    description: "National Heavy Weight Dry Iron features a non-stick coated soleplate and adjustable temperature dial for crisp pressing on cotton and lawn fabrics.",
                    src: "https://www.shopright.pk/images/product_gallery/1710760454_08_0005_Layer-172.png"
                }
            }
        }
    },

    acessories: {}
};


// console.log(allProducts.beautyProducts);
// console.log(allProducts["beautyProducts"]["skinCare"]["ponds"]["sunscreen"]);
// console.log(allProducts["beautyProducts"]);
// console.log(allProducts["homeAppliances"]);

var productsContainer = document.getElementById("productsContainer")

for (products in allProducts) {//beautyProducts
    // console.log(products, allProducts[products]);
    for (categories in allProducts[products]) {
        // console.log(categories, allProducts[products][categories]);
        for (brands in allProducts[products][categories]) {
            // console.log(brands, allProducts[products][categories][brands]);
            for (items in allProducts[products][categories][brands]) {
                // console.log(brands, allProducts[products][categories][brands][items]);
                productsContainer.innerHTML += `
                <div class="col">
    <div class="card h-100">
      <img src=${allProducts[products][categories][brands][items].src} class="card-img-top" alt="${allProducts[products][categories][brands][items].name}">
      <div class="card-body">
    
        <h5 class="card-title">${allProducts[products][categories][brands][items].name}</h5>
        <p class="card-text">${allProducts[products][categories][brands][items].description}</p>
          <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item active" aria-current="page">${brands.toUpperCase()}</li>
  </ol>
</nav>
         <div class="card-footer">
        <small class="text-body-secondary d-flex flex-md-column justify-content-between">
            <span class="mt-2">Price: Rs. ${allProducts[products][categories][brands][items].price}/- </span>
            <button class="btn btn-success">Add To Cart</button>
        </small>
      </div>
      </div>
    </div>
  </div>`
            }

        }
    }
}

var productMenu = document.getElementById("productMenu")
var categoryMenu = document.getElementById("categoryMenu")
productMenu.innerHTML =`<option value="">Select Product</option>`
for(var products in allProducts){
    // console.log(categories);
    productMenu.innerHTML +=`<option value="${products}">${products.toUpperCase()}</option>`
}
function productChange(){
    // console.log("change");
    productsContainer.innerHTML=""
    // console.log(allProducts[productMenu.value]);
    categoryMenu.innerHTML = `<option value="">Select Category</option>`
    for(var categories in allProducts[productMenu.value]){
        // console.log(allProducts[productMenu.value][categories]);
        categoryMenu.innerHTML+=`<option value="${categories}">${categories.toUpperCase()}</option>`
        for(var brands in allProducts[productMenu.value][categories]){
            for(var items in allProducts[productMenu.value][categories][brands]){
                // console.log(allProducts[productMenu.value][categories][brands][items]);
                var itemDetails = allProducts[productMenu.value][categories][brands][items]
                        productsContainer.innerHTML += `
                <div class="col">
    <div class="card h-100">
      <img src=${itemDetails.src} class="card-img-top" alt="${itemDetails.name}">
      <div class="card-body">
    
        <h5 class="card-title">${itemDetails.name}</h5>
        <p class="card-text">${itemDetails.description}</p>
          <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item active" aria-current="page">${brands.toUpperCase()}</li>
  </ol>
</nav>
         <div class="card-footer">
        <small class="text-body-secondary d-flex flex-md-column justify-content-between">
            <span class="mt-2">Price: Rs. ${itemDetails.price}/- </span>
            <button class="btn btn-success">Add To Cart</button>
        </small>
      </div>
      </div>
    </div>
  </div>`
            }
        }
    }
    
}
var sidebar = document.querySelector("#sidebar")
sidebar.style.display ="none"
function filterProducts(){
    sidebar.style.display ="block"
sidebar.innerHTML=""
     productsContainer.innerHTML=""
     for(var brands in allProducts[productMenu.value][categoryMenu.value]){
        sidebar.innerHTML +=`
                        <button onclick="filterBrands('${brands}')" class="btn btn-success w-100">${brands.toUpperCase()}</button>
`
        // console.log(allProducts[productMenu.value][categoryMenu.value][brands]);
        for(var items in allProducts[productMenu.value][categoryMenu.value][brands]){
            // console.log(allProducts[productMenu.value][categoryMenu.value][brands][items]);
            var itemDetails = allProducts[productMenu.value][categoryMenu.value][brands][items]
             productsContainer.innerHTML += `
                <div class="col">
    <div class="card h-100">
      <img src=${itemDetails.src} class="card-img-top" alt="${itemDetails.name}">
      <div class="card-body">
    
        <h5 class="card-title">${itemDetails.name}</h5>
        <p class="card-text">${itemDetails.description}</p>
          <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item active" aria-current="page">${brands.toUpperCase()}</li>
  </ol>
</nav>
         <div class="card-footer">
        <small class="text-body-secondary d-flex flex-md-column justify-content-between">
            <span class="mt-2">Price: Rs. ${itemDetails.price}/- </span>
            <button class="btn btn-success">Add To Cart</button>
        </small>
      </div>
      </div>
    </div>
  </div>`
        }
        
     }
}
function filterBrands(brand){
    // console.log("brands", brand);
    productsContainer.innerHTML=""
    for(var items in allProducts[productMenu.value][categoryMenu.value][brand]){
        // console.log(items);
        var itemDetails =  allProducts[productMenu.value][categoryMenu.value][brand][items] 
          productsContainer.innerHTML += `
                <div class="col">
    <div class="card h-100">
      <img src=${itemDetails.src} class="card-img-top" alt="${itemDetails.name}">
      <div class="card-body">
    
        <h5 class="card-title">${itemDetails.name}</h5>
        <p class="card-text">${itemDetails.description}</p>
          <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item active" aria-current="page">${brands.toUpperCase()}</li>
  </ol>
</nav>
         <div class="card-footer">
        <small class="text-body-secondary d-flexflex-md-column justify-content-between">
            <span class="mt-2">Price: Rs. ${itemDetails.price}/- </span>
            <button class="btn btn-success">Add To Cart</button>
        </small>
      </div>
      </div>
    </div>
  </div>`    
    }
    
}