// Ejemplo de interacción básica
document.addEventListener("DOMContentLoaded", () => {
  console.log("Portafolio cargado correctamente 🚀");

  // Pequeño efecto: mostrar alerta al hacer clic en proyectos
  const proyectos = document.querySelectorAll(".proyecto a");
  proyectos.forEach(link => {
    link.addEventListener("click", () => {
      alert("Estás a punto de visitar un proyecto en GitHub 😎");
    });
  });
});
