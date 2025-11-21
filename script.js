/* 
    Seleccionamos todos los elementos que vamos a manipular 
*/
const modal = document.querySelector(".modal"); // El modal
const overlay = document.querySelector(".overlay"); // El fondo oscuro
const openModalBtn = document.querySelector(".btn-open"); // Botón abrir
const closeModalBtn = document.querySelector(".btn-close"); // Botón cerrar

/* 
    Función para ABRIR el modal 
*/
const openModal = function () {
  modal.classList.remove("hidden"); // Muestra el modal
  overlay.classList.remove("hidden"); // Muestra el overlay
};
/* Evento: cuando el usuario hace click en el botón, se abre el modal */
openModalBtn.addEventListener("click", openModal);

/*     Función para CERRAR el modal -
*/
const closeModal = function () {
  modal.classList.add("hidden"); // Oculta el modal
  overlay.classList.add("hidden"); // Oculta el overlay
};

/* Botón de cerrar dentro del modal */
closeModalBtn.addEventListener("click", closeModal);


/* Cerrar modal haciendo clic en el overlay */
overlay.addEventListener("click", closeModal);

/* 
    Cerrar modal con la tecla Escape
    Solo funciona si el modal está abierto
*/
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal(); // Llamamos la función correcta
  }
});