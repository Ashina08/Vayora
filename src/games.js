
const quizQuestions = [
  {
    question: "Güneş sistemindeki en büyük gezegen hangisidir?",
    answers: ["Mars", "Jüpiter", "Venüs", "Merkür"],
    correct: "Jüpiter"
  },
  {
    question: "Suyun kimyasal formülü nedir?",
    answers: ["CO2", "O2", "H2O", "NaCl"],
    correct: "H2O"
  },
  {
    question: "Türkiye Cumhuriyeti hangi yıl kurulmuştur?",
    answers: ["1920", "1923", "1930", "1919"],
    correct: "1923"
  },
  {
    question: "Dünyanın en büyük okyanusu hangisidir?",
    answers: ["Atlas", "Hint", "Arktik", "Pasifik"],
    correct: "Pasifik"
  },
  {
    question: "İnsan vücudunda kanı pompalayan organ hangisidir?",
    answers: ["Akciğer", "Beyin", "Kalp", "Karaciğer"],
    correct: "Kalp"
  }
];

export function initGames() {
  const page =
    document.querySelector('[data-page="games"]') ||
    document.querySelector("#games") ||
    document.querySelector("#play");

  if (!page) {
    console.warn("VAYORA: Oyun alanı bulunamadı.");
    return;
  }

  let score = 0;
  let questionIndex = 0;
  let currentGame = "menu";
  let secretNumber = 0;
  let attempts = 0;

  const root = document.createElement("div");
  root.id = "vayora-games-root";
  root.style.cssText =
    "width:100%;max-width:900px;margin:20px auto;padding:20px;box-sizing:border-box;color:inherit;";

  page.appendChild(root);

  function renderMenu() {
    currentGame = "menu";

    root.innerHTML = `
      <div style="text-align:center;padding:20px 0;">
        <h2 style="font-size:28px;">VAYORA PLAY</h2>
        <p>Discover. Think. Play.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:25px;">
          <button data-game="quiz" style="${cardStyle}">
            <div style="font-size:38px;">🧠</div>
            <h3>Bilgi Yarışması</h3>
            <p>Bilgini test et ve puan kazan.</p>
            <strong>OYNA →</strong>
          </button>
          <button data-game="guess" style="${cardStyle}">
            <div style="font-size:38px;">🔢</div>
            <h3>Sayı Tahmini</h3>
            <p>Gizli sayıyı bulmaya çalış.</p>
            <strong>OYNA →</strong>
          </button>
        </div>
      </div>
    `;
  }

  const cardStyle =
    "padding:24px;border:1px solid #7776;border-radius:18px;background:transparent;color:inherit;text-align:center;cursor:pointer;";

  function renderQuiz() {
    currentGame = "quiz";
    score = 0;
    questionIndex = 0;
    showQuestion();
  }

  function showQuestion() {
    const question = quizQuestions[questionIndex];

    if (!question) {
      root.innerHTML = `
        <div style="text-align:center;padding:30px;">
          <h2>Yarışma tamamlandı!</h2>
          <p style="font-size:22px;">Puanın: ${score} / ${quizQuestions.length}</p>
          <button data-action="restart" style="${buttonStyle}">Tekrar oyna</button>
          <button data-action="menu" style="${buttonStyle}">Oyun menüsü</button>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div style="padding:20px;">
        <p>SORU ${questionIndex + 1} / ${quizQuestions.length}</p>
        <h2 style="margin:20px 0;">${question.question}</h2>
        <p>Puan: ${score}</p>
        <div style="display:grid;gap:12px;">
          ${question.answers.map(answer => `
            <button data-answer="${answer}" style="${buttonStyle}">
              ${answer}
            </button>
          `).join("")}
        </div>
        <p id="quizFeedback" aria-live="polite"></p>
        <button data-action="menu" style="${buttonStyle}">Menüye dön</button>
      </div>
    `;
  }

  function startGuessGame() {
    currentGame = "guess";
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    root.innerHTML = `
      <div style="text-align:center;padding:25px;">
        <h2>Sayı Tahmini</h2>
        <p>1 ile 100 arasında bir sayı tuttum.</p>
        <p>Bakalım bulabilecek misin?</p>
        <input id="guessInput" type="number" min="1" max="100"
          placeholder="Tahminini yaz"
          style="padding:12px;border-radius:10px;max-width:220px;width:100%;font-size:17px;">
        <div style="margin:15px;">
          <button data-action="guess" style="${buttonStyle}">Tahmin et</button>
        </div>
        <p id="guessFeedback" aria-live="polite"></p>
        <p id="guessAttempts">Deneme: 0</p>
        <button data-action="new-guess" style="${buttonStyle}">Yeni sayı</button>
        <button data-action="menu" style="${buttonStyle}">Menüye dön</button>
      </div>
    `;
  }

  const buttonStyle =
    "padding:13px 18px;border:1px solid #8888;border-radius:12px;background:transparent;color:inherit;font-size:15px;cursor:pointer;";

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.game === "quiz") {
      renderQuiz();
      return;
    }

    if (button.dataset.game === "guess") {
      startGuessGame();
      return;
    }

    if (button.dataset.answer && currentGame === "quiz") {
      const feedback = root.querySelector("#quizFeedback");
      const question = quizQuestions[questionIndex];

      if (button.dataset.answer === question.correct) {
        score++;
        feedback.textContent = "Doğru cevap! +1 puan";
      } else {
        feedback.textContent = "Bu kez olmadı. Doğru cevap: " + question.correct;
      }

      root.querySelectorAll("[data-answer]").forEach(item => {
        item.disabled = true;
        item.style.opacity = "0.65";
      });

      questionIndex++;

      const next = document.createElement("button");
      next.textContent = "Sonraki soru";
      next.style.cssText = buttonStyle;
      next.dataset.action = "next";
      root.querySelector("#quizFeedback").after(next);
      return;
    }

    if (button.dataset.action === "next") {
      showQuestion();
      return;
    }

    if (button.dataset.action === "restart") {
      renderQuiz();
      return;
    }

    if (button.dataset.action === "guess") {
      const input = root.querySelector("#guessInput");
      const feedback = root.querySelector("#guessFeedback");
      const value = Number(input.value);

      if (!Number.isInteger(value) || value < 1 || value > 100) {
        feedback.textContent = "Lütfen 1 ile 100 arasında bir tam sayı gir.";
        return;
      }

      attempts++;
      root.querySelector("#guessAttempts").textContent =
        "Deneme: " + attempts;

      if (value === secretNumber) {
        feedback.textContent =
          "Tebrikler! Sayıyı " + attempts + " denemede buldun!";
      } else if (value < secretNumber) {
        feedback.textContent = "Daha büyük bir sayı dene.";
      } else {
        feedback.textContent = "Daha küçük bir sayı dene.";
      }

      return;
    }

    if (button.dataset.action === "new-guess") {
      startGuessGame();
      return;
    }

    if (button.dataset.action === "menu") {
      renderMenu();
    }
  });

  renderMenu();
}
