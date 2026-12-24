
export function initGames() {
  const gameArea = document.querySelector("#gameArea");
  const quizStart = document.querySelector("#quizStart");
  const guessStart = document.querySelector("#guessStart");
  const scoreLabel = document.querySelector("#scoreLabel");

  if (!gameArea || !quizStart || !guessStart) {
    console.warn("VAYORA: Oyun alanı bulunamadı.");
    return;
  }

  let score = 0;
  let secretNumber = 0;
  let attempts = 0;

  const questions = [
    {
      question: "Güneş Sistemi'nin en büyük gezegeni hangisidir?",
      answers: ["Mars", "Jüpiter", "Venüs", "Merkür"],
      correct: "Jüpiter"
    },
    {
      question: "Suyun kimyasal formülü nedir?",
      answers: ["CO2", "O2", "H2O", "NaCl"],
      correct: "H2O"
    },
    {
      question: "Türkiye'nin başkenti neresidir?",
      answers: ["İstanbul", "İzmir", "Ankara", "Bursa"],
      correct: "Ankara"
    },
    {
      question: "Bitkiler fotosentez sırasında hangi gazı kullanır?",
      answers: ["Oksijen", "Karbondioksit", "Azot", "Hidrojen"],
      correct: "Karbondioksit"
    },
    {
      question: "Bir üçgenin iç açılarının toplamı kaç derecedir?",
      answers: ["90", "180", "270", "360"],
      correct: "180"
    }
  ];

  const style = document.createElement("style");

  style.textContent = `
    #gameArea {
      margin-top: 20px;
    }

    #gameArea .game-box {
      padding: 20px;
      border-radius: 16px;
      background: rgba(120, 110, 200, .08);
      border: 1px solid rgba(140, 130, 200, .2);
    }

    #gameArea .game-box h3 {
      margin-top: 0;
    }

    #gameArea .game-options {
      display: grid;
      gap: 10px;
      margin-top: 18px;
    }

    #gameArea button {
      cursor: pointer;
      padding: 12px 16px;
      border-radius: 10px;
      border: 1px solid rgba(140, 130, 200, .3);
      background: rgba(120, 110, 200, .12);
      color: inherit;
      font: inherit;
    }

    #gameArea button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }

    #gameArea .game-feedback {
      margin-top: 16px;
      font-weight: 600;
    }

    #gameArea input {
      width: 100%;
      max-width: 220px;
      box-sizing: border-box;
      padding: 12px;
      margin: 12px 0;
      border-radius: 9px;
      border: 1px solid rgba(140, 130, 200, .3);
      background: transparent;
      color: inherit;
      font: inherit;
    }

    #gameArea .game-close {
      margin-top: 18px;
    }
  `;

  document.head.appendChild(style);

  function updateScore(points) {
    score += points;

    if (scoreLabel) {
      scoreLabel.textContent = `Oyun puanı: ${score}`;
    }
  }

  function showGame(html) {
    gameArea.innerHTML = `
      <div class="game-box">
        ${html}
      </div>
    `;

    gameArea.classList.remove("hidden");
    gameArea.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }

  function closeGame() {
    gameArea.classList.add("hidden");
    gameArea.innerHTML = "";
  }

  function startQuiz() {
    let questionIndex = 0;
    let correctAnswers = 0;

    function renderQuestion() {
      if (questionIndex >= questions.length) {
        updateScore(correctAnswers * 10);

        showGame(`
          <h3>Oyun tamamlandı!</h3>
          <p>${questions.length} sorudan ${correctAnswers} tanesini doğru cevapladın.</p>
          <p>Kazandığın puan: ${correctAnswers * 10}</p>
          <button id="restartQuiz">Tekrar oyna</button>
          <button class="game-close" id="closeGame">Kapat</button>
        `);

        document.querySelector("#restartQuiz").addEventListener("click", startQuiz);
        document.querySelector("#closeGame").addEventListener("click", closeGame);
        return;
      }

      const question = questions[questionIndex];

      showGame(`
        <p class="eyebrow">SORU ${questionIndex + 1} / ${questions.length}</p>
        <h3>${question.question}</h3>

        <div class="game-options">
          ${question.answers.map((answer, index) => `
            <button data-answer="${index}">${answer}</button>
          `).join("")}
        </div>

        <p class="game-feedback" id="quizFeedback" aria-live="polite"></p>
      `);

      gameArea.querySelectorAll("[data-answer]").forEach((button) => {
        button.addEventListener("click", () => {
          const selected = question.answers[Number(button.dataset.answer)];
          const feedback = gameArea.querySelector("#quizFeedback");

          gameArea.querySelectorAll("[data-answer]").forEach((item) => {
            item.disabled = true;
          });

          if (selected === question.correct) {
            correctAnswers++;
            feedback.textContent = "Doğru cevap! +10 puan";
          } else {
            feedback.textContent = `Doğru cevap: ${question.correct}`;
          }

          const nextButton = document.createElement("button");
          nextButton.textContent = "Sonraki soru";
          nextButton.className = "game-close";

          nextButton.addEventListener("click", () => {
            questionIndex++;
            renderQuestion();
          });

          gameArea.querySelector(".game-box").appendChild(nextButton);
        });
      });
    }

    renderQuestion();
  }

  function startGuessGame() {
    secretNumber = Math.floor(Math.random() * 20) + 1;
    attempts = 0;

    showGame(`
      <p class="eyebrow">SAYI TAHMİNİ</p>
      <h3>1 ile 20 arasında bir sayı tuttum.</h3>
      <p>Tahminini gir ve sonucu öğren.</p>

      <input
        type="number"
        id="guessInput"
        min="1"
        max="20"
        placeholder="Tahminin"
      />

      <button id="checkGuess">Tahmin et</button>

      <p id="guessFeedback" class="game-feedback" aria-live="polite"></p>
      <button id="restartGuess">Yeniden başlat</button>
      <button class="game-close" id="closeGame">Kapat</button>
    `);

    document.querySelector("#checkGuess").addEventListener("click", checkGuess);
    document.querySelector("#restartGuess").addEventListener("click", startGuessGame);
    document.querySelector("#closeGame").addEventListener("click", closeGame);
  }

  function checkGuess() {
    const input = document.querySelector("#guessInput");
    const feedback = document.querySelector("#guessFeedback");
    const value = Number(input.value);

    if (
      input.value.trim() === "" ||
      !Number.isInteger(value) ||
      value < 1 ||
      value > 20
    ) {
      feedback.textContent = "1 ile 20 arasında tam sayı gir.";
      return;
    }

    attempts++;

    if (value === secretNumber) {
      feedback.textContent = `Tebrikler! ${attempts} denemede buldun. +20 puan`;
      updateScore(20);
      document.querySelector("#checkGuess").disabled = true;
    } else if (value < secretNumber) {
      feedback.textContent = "Daha büyük bir sayı dene.";
    } else {
      feedback.textContent = "Daha küçük bir sayı dene.";
    }
  }

  quizStart.addEventListener("click", startQuiz);
  guessStart.addEventListener("click", startGuessGame);
}
