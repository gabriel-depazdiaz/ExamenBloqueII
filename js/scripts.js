const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a")


//Menú desplegable para responsive
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML= "✕";
        menuBtn.setAttribute("aria-expanded", "true")
    } else{
        menuBtn.innerHTML= "☰"
        menuBtn.setAttribute("aria-expanded", "false")

    }
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    })
})

//Envio del formulario, push correo electrónico
const $form = document.querySelector("#formulario")
const $buttonMailto = document.querySelector("#envioCorreo")
$form.addEventListener("submit", handleSubmit)

function handleSubmit(event){
    event.preventDefault()
    const form = new FormData(this)
    console.log(form.get("nombre"))
    console.log(form.get("correo"))
    console.log(form.get("tel"))
    console.log(form.get("mensaje"))

    $buttonMailto.setAttribute("href", `mailto:ceduelvalleant@gmail.com?subject=${form.get("nombre")}${form.get("correo")}&body=${form.get("mensaje")}`)
    $buttonMailto.click()
}


//Ventana emergente
const tarjetas = document.querySelectorAll(".tarjeta");
const modo = document.getElementById("modoTarjeta");
const modoImg = document.getElementById("modoImg");
const modoTitulo = document.getElementById("modoTitulo");
const modoDescripcion = document.getElementById("modoDescripcion");
const cerrarModo = document.getElementById("cerrarModo");

//Información para las tarjetas
const infoHobbies = {
    "atletismo": {
        titulo: "Atletismo",
        descripcion: "Me apasiona el entrenamiento constante y la disciplina que el atletismo aporta a mi rutina. Correr me ayuda a mantener la mente enfocada y superar mis propios límites físicas."
    },
    "comic": {
        titulo: "Cómics",
        descripcion: "Disfruto enormemente de las novelas gráficas y las historietas. Es una excelente combinación de arte visual, diseño de personajes y narrativas creativas."
    },
    "libros": {
        titulo: "Libros",
        descripcion: "En la lectura he econtrado un mundo lleno de posivilidades \nMis favoritos: \nDemian - Hermann Hesse \nHarry Potter - JK Rowling \nMitos Griegos - Mary Pope Osborne \nEl jardin de las mariposas - Dot Hutchison"
    },
    "luna": {
        titulo: "Astronomía",
        descripcion: "Observar el cielo nocturno y seguir las fases de la luna es uno de mis pasatiempos favoritos. Me fascina la inmensidad del espacio y la naturaleza."
    },
    "musica": {
        titulo: "Música",
        descripcion: "La música es mi compañera indispensable mientras programo y diseño algo divertido. Disfruto descubrir nuevos géneros y ritmos de diferentes partes del mundo."
    },
    "peliculas": {
        titulo: "Cine y Películas",
        descripcion: "Me encanta elos guiones de ciencia ficción y los thrillers psicológicos que desafían al espectador con giros inesperados."
    }
};

//Asignar el evento clic a cada tarjeta
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        const img = tarjeta.querySelector("img");
        const altText = img.getAttribute("alt").toLowerCase();

        if (infoHobbies[altText]) {
            modoImg.src = img.src;
            modoTitulo.textContent = infoHobbies[altText].titulo;
            modoDescripcion.textContent = infoHobbies[altText].descripcion;
            
            modo.classList.add("show");
            document.body.style.overflow = "hidden"; //Deshabilita el scroll del fondo
        }
    });
});

//Cerrar la ventana 
cerrarModo.addEventListener("click", () => {
    modo.classList.remove("show");
    document.body.style.overflow = "auto"; //Habilita el scroll nuevamente
});

//Cerrar si el usuario hace clic afuera de la caja del contenido
window.addEventListener("click", (event) => {
    if (event.target === modo) {
        modo.classList.remove("show");
        document.body.style.overflow = "auto";
    }
});
