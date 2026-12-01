// Modal compartido: devuelve true solo si se confirma expresamente.
const mostrarAviso = (titulo, texto, tipo = "error") => {
    const modal = document.getElementById("modalAviso");
    const cancelar = document.getElementById("cancelarAviso");
    const aceptar = document.getElementById("aceptarAviso");
    if (modal.open) return Promise.resolve(false);
    modal.dataset.tipo = tipo;
    modal.returnValue = "cancelar";
    document.getElementById("tituloAviso").textContent = titulo;
    document.getElementById("textoAviso").textContent = texto;
    document.getElementById("iconoAviso").innerHTML = tipo === "exito"
        ? '<i class="bi bi-check-circle"></i>'
        : tipo === "confirmar" ? '<i class="bi bi-question-circle"></i>'
        : '<i class="bi bi-exclamation-circle"></i>';
    cancelar.hidden = tipo !== "confirmar";
    aceptar.textContent = tipo === "confirmar" ? "Confirmar voto" : "Aceptar";
    return new Promise(resolve => {
        modal.addEventListener("close", () => {
            resolve(modal.returnValue === "aceptar");
        }, { once: true });
        modal.showModal();
        (tipo === "confirmar" ? cancelar : aceptar).focus();
    });
};
const mostrarExito = (titulo, texto) => mostrarAviso(titulo, texto, "exito");
const mostrarError = texto => mostrarAviso("No se pudo completar la operación", texto, "error");
