// Abrir modal
document.getElementById("miperfil").addEventListener("click", () => {
  document.getElementById("modal-perfil").classList.remove("oculto");
});

// Cerrar modal con la X
document.getElementById("cerrar-modal").addEventListener("click", () => {
  document.getElementById("modal-perfil").classList.add("oculto");
});

// Cerrar haciendo click fuera del formulario
document.getElementById("modal-perfil").addEventListener("click", (e) => {
  if (e.target.id === "modal-perfil") {
    document.getElementById("modal-perfil").classList.add("oculto");
  }
});

