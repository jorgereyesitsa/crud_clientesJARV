
const header = document.querySelector('header');

window.addEventListener('scroll', function(){
    header.classList.toggle('sticky', window.scrollY > 60);
});

const imagenes = [
    'img/get.jpg',
    'img/getty1.jpg',
    'img/getty.jpg'
];
const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    heroSection.style.backgroundImage = `linear-gradient(to left,
        rgba(137,41,73,0.6),
        rgba(67,106,172,0.6),
        rgba(67,183,184,0.6)), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}

setInterval(cambiarImagen, intervalo);

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlaces = document.querySelectorAll('.menu a');

menu.onclick = () => {
    navbar.classList.toggle('open');
    menu.classList.toggle('bx-x');
}

enlaces.forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('open');
        menu.classList.remove('bx-x');
    };
});

document.addEventListener('DOMContentLoaded', () => {
    // CORREGIDO: Ahora coincide con el ID de tu HTML
    const contactForm = document.getElementById('formularioContacto');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nombre === '') {
                alert('Por favor, ingresa tu nombre.');
                document.getElementById('nombre').focus();
                return;
            }

            if (correo === '') {
                alert('Por favor, ingresa tu correo electrónico.');
                document.getElementById('correo').focus();
                return;
            }

            if (!emailRegex.test(correo)) {
                alert('Por favor, ingresa un correo electrónico válido.');
                document.getElementById('correo').focus();
                return;
            }

            if (mensaje === '') {
                alert('Por favor, ingresa tu mensaje.');
                document.getElementById('mensaje').focus();
                return;
            }

            // Si pasa todas las validaciones
            alert('¡Mensaje enviado con éxito!');
            contactForm.reset();
        });
    }
});
var typed= new Typed('#typed',{
    strings:['Te conectamos con nuestra experiencia</i>',
        'Salud y bienestar para cada miembro peludo de tu familia',
        'Conecta con los mejores especialistas veterinarios',
        'cliente feliz, tu mascota feliz'
    ],
    typeSpeed:50,
    backSpeed:50,
    loop: "true",
    cursorChar : ""
})
if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: true,
        pagination: {
            el: '.swiper-pagination',
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        scrollbar: {
            el: '.swiper-scrollbar',
        },
    });
}