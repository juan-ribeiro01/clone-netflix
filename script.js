// ====================
// MODAL
// ====================

const modal = document.getElementById("modal");

function abrirModal() {

    modal.style.display = "flex";

}

function fecharModal() {

    modal.style.display = "none";

}

window.onclick = function(event){

    if(event.target == modal){

        fecharModal();

    }

};

// ====================
// HEADER AO ROLAR
// ====================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

// ====================
// BOTÃO ASSISTIR
// ====================

const playButtons = document.querySelectorAll(".play");

playButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        window.open(

            "https://www.youtube.com/watch?v=b9EkMc79ZSU",

            "_blank"

        );

    });

});

// ====================
// ANIMAÇÃO DAS SEÇÕES
// ====================

const sections = document.querySelectorAll(".movies");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

sections.forEach(section=>{

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = ".8s";

    observer.observe(section);

});

// ====================
// PESQUISA
// ====================

const search = document.getElementById("search");

const movies = document.querySelectorAll(".movie");

search.addEventListener("keyup",()=>{

    const value = search.value.toLowerCase();

    movies.forEach(movie=>{

        const title = movie.innerText.toLowerCase();

        if(title.includes(value)){

            movie.style.display = "block";

        }

        else{

            movie.style.display = "none";

        }

    });

});

// ====================
// BOTÃO VOLTAR AO TOPO
// ====================

const btnTop = document.createElement("button");

btnTop.innerHTML = "↑";

btnTop.style.position = "fixed";

btnTop.style.bottom = "20px";

btnTop.style.right = "20px";

btnTop.style.width = "50px";

btnTop.style.height = "50px";

btnTop.style.border = "none";

btnTop.style.borderRadius = "50%";

btnTop.style.background = "#e50914";

btnTop.style.color = "white";

btnTop.style.fontSize = "25px";

btnTop.style.cursor = "pointer";

btnTop.style.display = "none";

btnTop.style.zIndex = "1000";

document.body.appendChild(btnTop);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        btnTop.style.display = "block";

    }

    else{

        btnTop.style.display = "none";

    }

});

btnTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ====================
// EFEITO HOVER
// ====================

movies.forEach(movie=>{

    movie.addEventListener("mouseenter",()=>{

        movie.style.zIndex = "10";

    });

    movie.addEventListener("mouseleave",()=>{

        movie.style.zIndex = "1";

    });

});