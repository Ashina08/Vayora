
export function initTools() {
  const cmInput = document.querySelector("#cmInput");
  const convertResult = document.querySelector("#convertResult");

  if (!cmInput || !convertResult) {
    console.warn("VAYORA: Uzunluk dönüştürücü alanı bulunamadı.");
    return;
  }

  function convertLength() {
    const inputValue = cmInput.value.trim();

    if (inputValue === "") {
      convertResult.textContent = "Sonuç burada görünecek.";
      return;
    }

    const centimeters = Number(inputValue);

    if (!Number.isFinite(centimeters)) {
      convertResult.textContent = "Lütfen geçerli bir sayı gir.";
      return;
    }

    const meters = centimeters / 100;
    const kilometers = centimeters / 100000;
    const millimeters = centimeters * 10;

    const format = (number) =>
      new Intl.NumberFormat("tr-TR", {
        maximumFractionDigits: 8
      }).format(number);

    convertResult.textContent =
      `${format(centimeters)} cm = ${format(meters)} m`;

    const extraInfo = document.createElement("small");

    extraInfo.style.display = "block";
    extraInfo.style.marginTop = "8px";
    extraInfo.style.opacity = "0.7";

    extraInfo.textContent =
      `${format(kilometers)} km · ${format(millimeters)} mm`;

    convertResult.appendChild(extraInfo);
  }

  cmInput.addEventListener("input", convertLength);

  convertLength();
}
