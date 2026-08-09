function convertir() {
  const dolares = parseFloat(document.getElementById("dolares").value);
  const tasa = parseFloat(document.getElementById("tasa").value);

  if (isNaN(dolares) || isNaN(tasa)) {
    document.getElementById("resultado").textContent =
      "Introduce los datos";
    return;
  }

  const bolivares = dolares * tasa;

  document.getElementById("resultado").textContent =
    bolivares.toLocaleString("es-VE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + " Bs";
}