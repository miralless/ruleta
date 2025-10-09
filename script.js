document.addEventListener("DOMContentLoaded", () => {
  const ruleta = document.getElementById("ruleta");
  const btnGirar = document.getElementById("btn-girar");

  const secciones = ["Rojo", "Verde", "Azul", "Amarillo", "Rosa", "Cian"];
  const seccionesPermitidas = [0, 2, 4, 5]; // índices permitidos
  const gradosPorSeccion = 360 / secciones.length;

  // El puntero está arriba, y el gradiente empieza en -90deg → desfase de 90°
  const desfase = 90 - (gradosPorSeccion / 2); // para alinear el cálculo con "from -90deg"

  let girando = false;
  let rotacionAcumulada = 0;

  btnGirar.addEventListener("click", () => {
    if (girando) return;
    girando = true;

    // Elegir aleatoriamente una sección permitida
    const indicePermitido = seccionesPermitidas[
      Math.floor(Math.random() * seccionesPermitidas.length)
    ];

    // Calcular el ángulo central de la sección
    const centroSeccion =
      indicePermitido * gradosPorSeccion + gradosPorSeccion / 2 - desfase;

    // Normalizar (0–360)
    const centroNormalizado = ((centroSeccion % 360) + 360) % 360;

    // Ángulo actual de la ruleta
    const rotacionActual = rotacionAcumulada % 360;

    // Calcular cuánto girar para que el puntero (arriba) apunte al centro de esa sección
    const rotacionNecesaria =
      ((270 - centroNormalizado - rotacionActual) % 360 + 360) % 360;

    // Entre 3 y 5 vueltas completas
    const vueltas = 3 + Math.floor(Math.random() * 3);
    const rotacionObjetivo = rotacionAcumulada + vueltas * 360 + rotacionNecesaria;

    // Aplicar rotación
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
