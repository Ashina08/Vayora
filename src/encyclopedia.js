
export function initEncyclopedia() {
  const articleList = document.querySelector("#articleList");
  const articleSearch = document.querySelector("#articleSearch");

  if (!articleList || !articleSearch) {
    console.warn("VAYORA: Ansiklopedi alanı bulunamadı.");
    return;
  }

  const articles = [
    {
      category: "Uzay",
      title: "Güneş Sistemi",
      description: "Güneş'in kütle çekimiyle bir arada tuttuğu gezegenler ve diğer gök cisimlerinden oluşur.",
      content: "Güneş Sistemi; Güneş, sekiz gezegen, cüce gezegenler, uydular, asteroitler ve kuyruklu yıldızlardan oluşur. Dünya da bu sistemin bir parçasıdır."
    },
    {
      category: "Bilim",
      title: "Atom",
      description: "Maddenin kimyasal özelliklerini taşıyan temel yapı birimidir.",
      content: "Atom; proton ve nötronlardan oluşan bir çekirdek ile çekirdek çevresindeki elektronlardan meydana gelir. Proton pozitif, elektron negatif elektrik yüküne sahiptir."
    },
    {
      category: "Tarih",
      title: "Göktürk Kağanlığı",
      description: "Türk tarihinin önemli siyasi oluşumlarından biridir.",
      content: "Göktürk Kağanlığı, 6. yüzyılda Orta Asya'da kurulmuştur. Türk adını devlet adı olarak kullanan ilk siyasi teşkilatlanma olarak bilinir. Orhun Yazıtları bu dönemin önemli tarihî kaynakları arasındadır."
    },
    {
      category: "Doğa",
      title: "Fotosentez",
      description: "Bitkilerin ışık enerjisini kimyasal enerjiye dönüştürdüğü süreçtir.",
      content: "Fotosentez sırasında bitkiler ışık enerjisini kullanarak karbondioksit ve sudan glikoz üretir. Bu süreçte oksijen açığa çıkar."
    },
    {
      category: "Teknoloji",
      title: "Yapay Zekâ",
      description: "Bilgisayarların belirli görevleri öğrenmesini ve gerçekleştirmesini sağlayan teknolojiler alanıdır.",
      content: "Yapay zekâ; örüntü tanıma, dil işleme, görüntü analizi ve tahmin gibi görevlerde kullanılabilir. Bazı sistemler büyük veri kümelerinden öğrenerek çalışır."
    },
    {
      category: "Coğrafya",
      title: "Atmosfer",
      description: "Dünya'yı çevreleyen gaz tabakasıdır.",
      content: "Atmosfer büyük ölçüde azot ve oksijenden oluşur. Hava olaylarının gerçekleştiği troposfer, atmosferin en alt katmanıdır."
    },
    {
      category: "Bilim",
      title: "DNA",
      description: "Canlıların kalıtsal bilgilerinin taşınmasında görev alan moleküldür.",
      content: "DNA, genetik bilgiyi taşıyan çift sarmal yapılı bir moleküldür. Dört temel bazı adenin, timin, guanin ve sitozindir."
    },
    {
      category: "Doğa",
      title: "Biyoçeşitlilik",
      description: "Bir bölgedeki canlı çeşitliliğini ifade eder.",
      content: "Biyoçeşitlilik; genetik çeşitlilik, tür çeşitliliği ve ekosistem çeşitliliğini kapsar. Ekosistemlerin dengesi ve dayanıklılığı açısından önemlidir."
    }
  ];

  let selectedCategory = "Tümü";

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }

  function render() {
    const searchTerm = articleSearch.value.trim().toLocaleLowerCase("tr-TR");

    const filtered = articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "Tümü" ||
        article.category === selectedCategory;

      const searchableText = (
        article.title + " " +
        article.description + " " +
        article.content + " " +
        article.category
      ).toLocaleLowerCase("tr-TR");

      return matchesCategory && searchableText.includes(searchTerm);
    });

    const categories = ["Tümü", ...new Set(articles.map((article) => article.category))];

    articleList.innerHTML = `
      <div class="encyclopedia-categories">
        ${categories.map((category) => `
          <button
            type="button"
            class="secondary"
            data-category="${escapeHTML(category)}"
            aria-pressed="${selectedCategory === category}"
          >
            ${escapeHTML(category)}
          </button>
        `).join("")}
      </div>

      <div class="article-results">
        ${
          filtered.length
            ? filtered.map((article, index) => `
                <article class="panel article-card">
                  <p class="eyebrow">${escapeHTML(article.category)}</p>
                  <h3>${escapeHTML(article.title)}</h3>
                  <p class="muted">${escapeHTML(article.description)}</p>
                  <button type="button" class="secondary" data-article="${articles.indexOf(article)}">
                    Devamını oku
                  </button>
                </article>
              `).join("")
            : `<p class="muted">Aramana uygun bir içerik bulunamadı.</p>`
        }
      </div>

      <div id="articleDetail" class="panel hidden" aria-live="polite"></div>
    `;
  }

  articleSearch.addEventListener("input", render);

  articleList.addEventListener("click", (event) => {
    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {
      selectedCategory = categoryButton.dataset.category;
      render();
      return;
    }

    const articleButton = event.target.closest("[data-article]");

    if (articleButton) {
      const article = articles[Number(articleButton.dataset.article)];

      if (!article) return;

      const detail = articleList.querySelector("#articleDetail");

      detail.innerHTML = `
        <p class="eyebrow">${escapeHTML(article.category)}</p>
        <h3>${escapeHTML(article.title)}</h3>
        <p>${escapeHTML(article.content)}</p>
        <button type="button" class="secondary" data-close-article>
          Geri dön
        </button>
      `;

      detail.classList.remove("hidden");
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (event.target.closest("[data-close-article]")) {
      const detail = articleList.querySelector("#articleDetail");
      detail.classList.add("hidden");
      detail.innerHTML = "";
    }
  });

  render();
}
