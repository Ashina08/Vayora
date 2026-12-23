
export function initTools() {
  const page =
    document.querySelector('[data-page="tools"]') ||
    document.querySelector("#tools") ||
    document.querySelector("#utilities");

  if (!page) {
    console.warn("VAYORA: Araçlar bölümü HTML içinde bulunamadı.");
    return;
  }

  const root = document.createElement("div");
  root.id = "vayora-tools-root";
  page.appendChild(root);

  const tools = [
    {
      id: "length",
      name: "Uzunluk Dönüştürücü",
      description: "Metre, kilometre, santimetre ve milimetre arasında dönüşüm yap.",
      units: {
        mm: 0.001,
        cm: 0.01,
        m: 1,
        km: 1000
      }
    },
    {
      id: "weight",
      name: "Kütle Dönüştürücü",
      description: "Miligram, gram, kilogram ve ton arasında dönüşüm yap.",
      units: {
        mg: 0.000001,
        g: 0.001,
        kg: 1,
        ton: 1000
      }
    }
  ];

  const styles = `
    #vayora-tools-root {
      color: inherit;
      padding: 20px 0;
    }

    #vayora-tools-root .tools-heading {
      margin-bottom: 22px;
    }

    #vayora-tools-root .tools-heading h2 {
      font-size: 25px;
      margin: 0 0 8px;
    }

    #vayora-tools-root .tools-heading p {
      opacity: .7;
      margin: 0;
    }

    #vayora-tools-root .tool-card {
      padding: 22px;
      margin-bottom: 18px;
      border: 1px solid rgba(140, 140, 180, .2);
      border-radius: 18px;
      background: rgba(120, 120, 160, .06);
    }

    #vayora-tools-root .tool-card h3 {
      margin: 0 0 7px;
    }

    #vayora-tools-root .tool-card p {
      opacity: .7;
      margin: 0 0 18px;
    }

    #vayora-tools-root .tool-fields {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    #vayora-tools-root input,
    #vayora-tools-root select {
      width: 100%;
      min-width: 0;
      padding: 13px;
      border-radius: 10px;
      border: 1px solid rgba(140, 140, 180, .3);
      background: var(--input-bg, rgba(100, 100, 130, .1));
      color: inherit;
      font: inherit;
      box-sizing: border-box;
    }

    #vayora-tools-root label {
      display: block;
      font-size: 13px;
      opacity: .75;
      margin-bottom: 7px;
    }

    #vayora-tools-root .tool-result {
      margin-top: 16px;
      padding: 15px;
      border-radius: 12px;
      background: rgba(110, 100, 220, .12);
      overflow-wrap: anywhere;
    }

    #vayora-tools-root .result-value {
      font-size: 21px;
      font-weight: 700;
      margin-top: 5px;
    }

    #vayora-tools-root .tool-error {
      color: #e06b78;
      font-size: 13px;
      margin-top: 10px;
    }

    @media (max-width: 520px) {
      #vayora-tools-root .tool-fields {
        grid-template-columns: 1fr;
      }

      #vayora-tools-root .tool-card {
        padding: 16px;
      }
    }
  `;

  const styleElement = document.createElement("style");
  styleElement.textContent = styles;
  root.appendChild(styleElement);

  root.insertAdjacentHTML(
    "beforeend",
    `
      <div class="tools-heading">
        <h2>VAYORA Tools</h2>
        <p>Günlük hesaplamalar ve pratik dönüşüm araçları.</p>
      </div>

      ${tools.map((tool) => `
        <section class="tool-card" data-tool="${tool.id}">
          <h3>${tool.name}</h3>
          <p>${tool.description}</p>

          <div class="tool-fields">
            <div>
              <label for="${tool.id}-value">Değer</label>
              <input
                id="${tool.id}-value"
                type="number"
                step="any"
                placeholder="Bir değer gir"
                data-value
              />
            </div>

            <div>
              <label for="${tool.id}-from">Başlangıç birimi</label>
              <select id="${tool.id}-from" data-from>
                ${Object.keys(tool.units).map((unit) =>
                  `<option value="${unit}">${unit}</option>`
                ).join("")}
              </select>
            </div>

            <div>
              <label for="${tool.id}-to">Hedef birim</label>
              <select id="${tool.id}-to" data-to>
                ${Object.keys(tool.units).map((unit) =>
                  `<option value="${unit}">${unit}</option>`
                ).join("")}
              </select>
            </div>
          </div>

          <div class="tool-result" aria-live="polite">
            <div>Sonuç</div>
            <div class="result-value" data-result>Henüz hesaplanmadı</div>
            <div class="tool-error" data-error></div>
          </div>
        </section>
      `).join("")}
    `
  );

  function calculate(card, tool) {
    const valueInput = card.querySelector("[data-value]");
    const fromSelect = card.querySelector("[data-from]");
    const toSelect = card.querySelector("[data-to]");
    const resultElement = card.querySelector("[data-result]");
    const errorElement = card.querySelector("[data-error]");

    const value = Number(valueInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    errorElement.textContent = "";

    if (valueInput.value.trim() === "" || !Number.isFinite(value)) {
      resultElement.textContent = "Bir değer gir.";
      return;
    }

    const converted = value * tool.units[from] / tool.units[to];

    if (!Number.isFinite(converted)) {
      resultElement.textContent = "Hesaplanamadı.";
      errorElement.textContent = "Lütfen geçerli bir değer gir.";
      return;
    }

    const formatted = new Intl.NumberFormat("tr-TR", {
      maximumFractionDigits: 10
    }).format(converted);

    resultElement.textContent = `${formatted} ${to}`;
  }

  tools.forEach((tool) => {
    const card = root.querySelector(`[data-tool="${tool.id}"]`);

    card.addEventListener("input", () => calculate(card, tool));
    card.addEventListener("change", () => calculate(card, tool));
  });
}
