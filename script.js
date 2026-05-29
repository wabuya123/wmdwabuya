window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".custom-nav");

    if(window.scrollY > 50){

        navbar.style.background = "#06080f";

    }else{

        navbar.style.background = "rgba(0,0,0,0.4)";

    }

});