const botones = document.querySelectorAll(".categorias button");

botones.forEach((boton) => {

  boton.addEventListener("click", () => {

    botones.forEach((btn) => {
      btn.classList.remove("active");
    });

    boton.classList.add("active");

  });

});