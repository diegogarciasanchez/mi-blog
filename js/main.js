document.addEventListener("DOMContentLoaded", () => {

  /* FOOTER dinámico */
  const footerText = document.getElementById("footerText");
  footerText.textContent =
    `© ${new Date().getFullYear()} Blog de Diego García`;

  /* BOTÓN VOLVER ARRIBA */
  const arribaBtn = document.getElementById("arribaBtn");
  arribaBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* MODO OSCURO */
  const modoOscuroBtn = document.getElementById("modoOscuroBtn");
  modoOscuroBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

  /* CAMBIAR COLOR PRINCIPAL */
  const cambiarColoresBtn = document.getElementById("cambiarColoresBtn");
  const colores = ["#1e90ff", "#e63946", "#38b000", "#6a4c93", "#f77f00"];
  let indice = 0;

  cambiarColoresBtn.addEventListener("click", () => {
    indice = (indice + 1) % colores.length;
    document.documentElement.style.setProperty("--color-principal", colores[indice]);
  });

  /* MENÚ RESPONSIVE */
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.querySelector(".menu");

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

});