document.addEventListener("DOMContentLoaded", () => {
  const ruleta = document.getElementById("ruleta");
  const btnGirar = document.getElementById("btn-girar");

  const secciones = ["Rojo", "Verde", "Azul", "Amarillo", "Rosa", "Cian"];
  const gradosPorSeccion = 360 / secciones.length;

  let girando = false;
  let rotacionAcumulada = 0;

  btnGirar.addEventListener("click", () => {
    if (girando) return;
    girando = true;

    const vueltas = 3 + Math.floor(Math.random() * 3);
    const rotacionExtra = Math.floor(Math.random() * 360);
    const rotacionObjetivo = rotacionAcumulada + vueltas * 360 + rotacionExtra;

    ruleta.style.transition = "transform 4s cubic-bezier(0.17, 0.67, 0.83, 0.67)";
    ruleta.style.transform = `rotate(${rotacionObjetivo}deg)`;

    rotacionAcumulada = rotacionObjetivo;

    ruleta.addEventListener(
      "transitionend",
      () => {
        girando = false;
      },
      { once: true }
    );
  });
});
