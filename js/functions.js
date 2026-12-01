// Variable querySelector ayuda a seleccionar elementos del DOM
const toggleMenu =  document.querySelector('.header');
const openMenu = toggleMenu.querySelector('.header__menu--icons');
const toggleMenuButton = document.querySelector('.menu');
const closeMenuButton = toggleMenuButton.querySelector('.menu__nav--header i');
const openCart = toggleMenu.querySelector('.header__menu--cart');
const cart = document.querySelector('.cart');
const closeCart = cart.querySelector('i');

// Eventos de apertura y cierre del menú
openMenu.addEventListener('click', () => {
    toggleMenuButton.classList.toggle("show");   
});

closeMenuButton.addEventListener('click', () => {
    toggleMenuButton.classList.remove("show");
});

// Evento para abrir el carrito
openCart.addEventListener('click', () => {
     cart.classList.add("showcart");
});

closeCart.addEventListener('click', () =>{
    cart.classList.remove("showcart");
});



const addProductItem = document.querySelectorAll('.products__item--button');
const cartCount = document.querySelector('.cart_item_count');
let contador = 0; // Variable para llevar el número de productos

// --- FUNCIÓN PARA MOSTRAR U OCULTAR LA BURBUJA ---
function actualizarContador() {
    if (contador === 0) {
        cartCount.classList.add('cart_item_hidden'); // Se oculta si no hay productos
    } else {
        cartCount.classList.remove('cart_item_hidden'); // Se muestra si hay 1 o más
    }
}

// Ejecutamos la función al cargar la página para que empiece oculta
actualizarContador();

addProductItem.forEach(elem => {
    elem.addEventListener('click', () => {
        // Como tu botón y article son hermanos, subimos a .products__item primero
        const productContainer = elem.closest('.products__item');
        const productItem = productContainer ? productContainer.querySelector('.products__item--primary') : elem.closest('.products__item--primary');
        
        if (!productItem) return;

        const productTitle = productItem.querySelector('.products__item--description').textContent;
        const productPrice = productItem.querySelector('.products__item--prices').textContent;
        const productImage = productItem.querySelector('.products__item--photo').src;

        const cartItemElement = document.createElement('div');
        cartItemElement.classList.add('cart-item');
        
        cartItemElement.innerHTML = `
             <img src="${productImage}" alt="${productTitle}">
            <p>${productTitle}</p>
            <p>${productPrice}</p>
            <i class="icon_remove_product"><img src="img/trash.svg" alt="icono quitar"></i>
        `;

        const cartButtons = cart.querySelector('.cartbtn');
        if (cartButtons) {
            cart.insertBefore(cartItemElement, cartButtons);
        } else {
            cart.appendChild(cartItemElement);
        }

        contador++;
        cartCount.textContent = contador;
        
        // Actualizamos la visibilidad de la burbuja al agregar
        actualizarContador();
    })
});

cart.addEventListener('click', (e) => {
    if (e.target.closest('.icon_remove_product')) {
        const itemToRemove = e.target.closest('.cart-item');
        
        if (itemToRemove) {
            itemToRemove.remove();
            contador--;
            cartCount.textContent = contador;
            
            // Actualizamos la visibilidad de la burbuja al eliminar (si llega a 0, se vuelve a ocultar)
            actualizarContador();
        }
    }
});


const buttonNext = document.querySelector(".swiper-button-next"),
      buttonBefore = document.querySelector(".swiper-button-before"),
      carrouselSlider = document.querySelector("#slider"),
      productsSlider = document.querySelectorAll(".banner_products_slide");




buttonNext.addEventListener("click" , e => sliderNext())
buttonBefore.addEventListener("click",e => sliderBefore())

setInterval(() =>{
    sliderNext()
},3000)


let operacion = 0,
    counter = 0,
    widthImg = 100 / productsSlider.length; 

function sliderNext(){
   

    if(counter >= productsSlider.length-1){
            counter = 0;
            operacion = 0;
             carrouselSlider.style.transform = `translate(-${operacion}%)`;
            carrouselSlider.style.transition = `none`;

            return;

    }
        counter++;
        operacion = operacion + widthImg;
         carrouselSlider.style.transform = `translate(-${operacion}%)`;
        carrouselSlider.style.transition = `all .5s ease`;
    
    
}

function sliderBefore(){
        counter--;

        if(counter < 0){

            counter = productsSlider.length-1;
            operacion = widthImg * (productsSlider.length-1);
            carrouselSlider.style.transform = `translate(-${operacion}%)`;
              carrouselSlider.style.transition = `none`;
              return;
        }
       

    operacion = operacion - widthImg;
    carrouselSlider.style.transform = `translate(-${operacion}%)`;
    carrouselSlider.style.transition = `all .5s ease`;
        
}