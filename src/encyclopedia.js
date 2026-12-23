
const articles = [
  {
    category: "Bilim ve Uzay",
    title: "Jüpiter",
    icon: "🪐",
    description: "Güneş sisteminin en büyük gezegenidir.",
    content: "Jüpiter bir gaz devidir. Büyük Kırmızı Leke adı verilen devasa atmosferik fırtınasıyla tanınır. Çok sayıda doğal uydusu bulunur."
  },
  {
    category: "Bilim ve Uzay",
    title: "Kara Delikler",
    icon: "🌌",
    description: "Kütle çekiminin son derece güçlü olduğu kozmik bölgelerdir.",
    content: "Kara delikler, ışığın bile kaçamadığı kadar güçlü kütle çekimine sahip uzay bölgeleridir. Olay ufku, geri dönüşün mümkün olmadığı sınırı tanımlar."
  },
  {
    category: "Tarih",
    title: "Göktürk Kağanlığı",
    icon: "🏛️",
    description: "Türk adını devlet adı olarak kullanan ilk Türk kağanlığıdır.",
    content: "Göktürk Kağanlığı 6. yüzyılda kurulmuştur. Orhun Yazıtları, Türk dili ve tarihi açısından çok önemli kaynaklardır."
  },
  {
    category: "Tarih",
    title: "İpek Yolu",
    icon: "🐫",
    description: "Asya ile Avrupa arasında uzanan tarihî ticaret ağlarıdır.",
    content: "İpek Yolu tek bir yoldan oluşmaz. Farklı dönemlerde değişen kara ve deniz güzergâhlarından oluşan geniş bir ticaret ağıdır."
  },
  {
    category: "Doğa",
    title: "Mavi Balina",
    icon: "🐋",
    description: "Bilinen en büyük hayvan türüdür.",
    content: "Mavi balina okyanuslarda yaşar ve kril adı verilen küçük deniz canlılarıyla beslenir. Yaşamını sürdürebilmesi için geniş okyanus ekosistemlerine ihtiyaç duyar."
  },
  {
    category: "Teknoloji",
    title: "Yapay Zekâ",
    icon: "🤖",
    description: "Bilgisayarların belirli görevleri öğrenmesini ve gerçekleştirmesini sağlayan teknolojiler alanıdır.",
    content: "Yapay zekâ; dil işleme, görüntü tanıma, tahmin, öneri sistemleri ve robotik gibi alanlarda kullanılır. Her yapay zekâ sistemi insan gibi düşünmez."
  },
  {
    category: "Coğrafya",
    title: "Pasifik Okyanusu",
    icon: "🌊",
    description: "Dünyanın en büyük okyanusudur.",
    content: "Pasifik Okyanusu Asya ve Avustralya ile Amerika kıtaları arasında yer alır. Çok sayıda ada ve derin okyanus çukuruna ev sahipliği yapar."
  },
  {
    category: "Bilim ve Uzay",
    title: "DNA",
    icon: "🧬",
    description: "Canlıların kalıtsal bilgisinin taşınmasında görev alır.",
    content: "DNA, genetik bilgiyi taşıyan moleküldür. Çift sarmal yapıya sahiptir ve hücrelerdeki birçok biyolojik sürecin temelini oluşturur."
  }
];

export function initEncyclopedia() {
  const page =
    document.querySelector('[data-page="discover"]') ||
    document.querySelector("#discover") ||
    document.querySelector("#encyclopedia");

  if (!page) {
    console.warn("VAYORA: Ansiklopedi alanı bulunamadı.");
    return;
  }

  const root = document.createElement("div");
  root.id = "vayora-encyclopedia";
  root.style.cssText =
    "max-width:1000px;margin:20px auto;padding:20px;box-sizing:border-box;color:inherit;";

  page.appendChild(root);

  let selectedCategory = "Tümü";

  function render() {
    const categories = [
      "Tümü",
      ...new Set(articles.map(article => article.category))
    ];

    const search = root.querySelector("#encyclopediaSearch")?.value || "";
    const query = search.toLocaleLowerCase("tr");

    const filtered = articles.filter(article => {
      const matchesCategory =
        selectedCategory === "Tümü" ||
        article.category === selectedCategory;

      const searchable =
        `${article.title} ${article.description} ${article.content}`
          .toLocaleLowerCase("tr");

      return matchesCategory && searchable.includes(query);
    });

    root.innerHTML = `
      <header style="margin-bottom:25px;">
        <p style="letter-spacing:3px;opacity:.7;">VAYORA DISCOVER</p>
        <h2 style="font-size:30px;margin:8px 0;">Bilgi Kütüphanesi</h2>
        <p>Merak ettiğin konuları keşfet.</p>
      </header>

      <input
        id="encyclopediaSearch"
        type="search"
        placeholder="Bilgi ara..."
        value="${escapeHTML(search)}"
        style="width:100%;box-sizing:border-box;padding:14px;border:1px solid #8888;border-radius:12px;background:transparent;color:inherit;font-size:16px;"
      >

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:18px 0;">
        ${categories.map(category => `
          <button
            data-category="${escapeHTML(category)}"
            style="${buttonStyle}${selectedCategory === category ? "border-color:#8b7cff;background:#8b7cff22;" : ""}"
          >${escapeHTML(category)}</button>
        `).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">
        ${filtered.map((article, index) => `
          <article style="border:1px solid #8885;border-radius:16px;padding:18px;">
            <div style="font-size:32px;">${article.icon}</div>
            <small style="opacity:.7;">${escapeHTML(article.category)}</small>
            <h3>${escapeHTML(article.title)}</h3>
            <p>${escapeHTML(article.description)}</p>
            <button data-article="${index}" style="${buttonStyle}">Devamını oku →</button>
          </article>
        `).join("")}
      </div>

      ${filtered.length === 0 ? "<p>Aradığın bilgi bulunamadı.</p>" : ""}
      <div id="articleDetail" style="margin-top:20px;"></div>
    `;

    root.querySelector("#encyclopediaSearch")
      .addEventListener("input", () => {
        const value = root.querySelector("#encyclopediaSearch").value;
        render();
        const newInput = root.querySelector("#encyclopediaSearch");
        newInput.focus();
        newInput.setSelectionRange(value.length, value.length);
      });
  }

  const buttonStyle =
    "padding:9px 13px;border:1px solid #8888;border-radius:10px;background:transparent;color:inherit;cursor:pointer;";

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  root.addEventListener("click", event => {
    const categoryButton = event.target.closest("[data-category]");
    const articleButton = event.target.closest("[data-article]");

    if (categoryButton) {
      selectedCategory = categoryButton.dataset.category;
      render();
      return;
    }

    if (articleButton) {
      const search = root.querySelector("#encyclopediaSearch")?.value || "";
      const query = search.toLocaleLowerCase("tr");

      const filtered = articles.filter(article => {
        const matchesCategory =
          selectedCategory === "Tümü" ||
          article.category === selectedCategory;

        const searchable =
          `${article.title} ${article.description} ${article.content}`
            .toLocaleLowerCase("tr");

        return matchesCategory && searchable.includes(query);
      });

      const article = filtered[Number(articleButton.dataset.article)];
      if (!article) return;

      root.querySelector("#articleDetail").innerHTML = `
        <article style="border:1px solid #8b7cff88;border-radius:18px;padding:22px;">
          <div style="font-size:42px;">${article.icon}</div>
          <small>${escapeHTML(article.category)}</small>
          <h2>${escapeHTML(article.title)}</h2>
          <p>${escapeHTML(article.content)}</p>
          <button data-close-article style="${buttonStyle}">Kapat</button>
        </article>
      `;

      return;
    }

    if (event.target.closest("[data-close-article]")) {
      root.querySelector("#articleDetail").innerHTML = "";
    }
  });

  render();
}
