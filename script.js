const STORAGE_KEYS = {
  COMPLETED: "ava_mat_basica_done_v1",
  STREAK: "ava_mat_basica_streak_v1",
  THEME: "ava_mat_basica_theme_v1",
  STUDENT_NAME: "ava_mat_basica_student_v1",
  CERT_CODE: "ava_mat_basica_cert_code_v1",
  GEMINI_KEY: "ava_mat_basica_gemini_key_v1",
  GEMINI_MODEL: "ava_mat_basica_gemini_model_v1"
};

const lessons = [
  {
    id: "expressoes-numericas",
    tag: "Módulo 01 • Aritmética",
    title: "Expressões Numéricas e Ordem das Operações",
    lead: "Aprenda a hierarquia correta para resolver expressões com parênteses, colchetes, chaves e as quatro operações.",
    body: `
      <p>As <strong>expressões numéricas</strong> reúnem diversas operações em uma mesma sentença matemática. Para obter o resultado exato, seguimos duas regras fundamentais:</p>
      <h3>1. Prioridade das Operações</h3>
      <ul>
        <li><strong>1º</strong> Potenciação e Radiciação;</li>
        <li><strong>2º</strong> Multiplicação e Divisão (da esquerda para a direita);</li>
        <li><strong>3º</strong> Adição e Subtração (da esquerda para a direita).</li>
      </ul>
      <div class="formula-box">Sinais de associação: 1º ( Parênteses ) → 2º [ Colchetes ] → 3º { Chaves }</div>
      <div class="example-box">
        <span class="example-box__title">Exemplo Resolvido</span>
        <p>Calcule: <strong>30 − [ 4 + 2 × (8 − 3) ]</strong><br>
        → 30 − [ 4 + 2 × 5 ] = 30 − [ 4 + 10 ] = 30 − 14 = <strong>16</strong></p>
      </div>
    `,
    quiz: {
      question: "Qual é o resultado da expressão 25 − 3 × (4 + 2) + 1?",
      options: ["133", "8", "6", "10"],
      answerIndex: 1,
      explanation: "Parênteses: 4 + 2 = 6. Multiplicação: 3 × 6 = 18. Depois: 25 − 18 + 1 = 8."
    },
    generatorType: "ordem"
  },
  {
    id: "fracoes",
    tag: "Módulo 02 • Números Racionais",
    title: "Frações: Simplificação e Operações Básicas",
    lead: "Entenda como representar partes de um inteiro, encontrar frações equivalentes e operar com denominadores iguais ou diferentes.",
    body: `
      <p>Na fração <strong>a/b</strong> (com b ≠ 0), <strong>a</strong> é o numerador e <strong>b</strong> é o denominador.</p>
      <table class="math-table">
        <thead>
          <tr><th>Operação</th><th>Procedimento</th><th>Exemplo</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Soma / Subtração</strong></td><td>Iguale os denominadores via MMC e opere os numeradores.</td><td>1/2 + 1/3 = 5/6</td></tr>
          <tr><td><strong>Multiplicação</strong></td><td>Multiplique numerador por numerador e denominador por denominador.</td><td>2/3 × 4/5 = 8/15</td></tr>
          <tr><td><strong>Divisão</strong></td><td>Mantenha a 1ª fração e multiplique pelo inverso da 2ª.</td><td>1/2 ÷ 3/4 = 2/3</td></tr>
        </tbody>
      </table>
    `,
    quiz: {
      question: "Quanto é o resultado simplificado de 3/4 + 1/8?",
      options: ["4/12", "7/8", "1/2", "4/8"],
      answerIndex: 1,
      explanation: "Transformando 3/4 em 6/8 e somando 1/8, obtemos 7/8."
    },
    generatorType: "divisao_exata"
  },
  {
    id: "porcentagem",
    tag: "Módulo 03 • Matemática Comercial",
    title: "Porcentagem: Descontos e Acréscimos",
    lead: "Domine o cálculo percentual aplicado a compras, juros simples, gráficos e estatísticas.",
    body: `
      <p>Toda porcentagem representa uma fração de denominador 100.</p>
      <div class="formula-box">p% = p / 100 &nbsp;&nbsp;|&nbsp;&nbsp; 25% de 80 = 0,25 × 80 = 20</div>
      <div class="example-box">
        <span class="example-box__title">Exemplo Resolvido</span>
        <p>Um produto de <strong>R$ 200,00</strong> com <strong>15% de desconto</strong> passa a custar:<br>
        15% de 200 = R$ 30,00 → 200 − 30 = <strong>R$ 170,00</strong>.</p>
      </div>
    `,
    quiz: {
      question: "Em uma turma de 40 estudantes, 35% são homens. Quantas mulheres há na turma?",
      options: ["14 mulheres", "26 mulheres", "24 mulheres", "16 mulheres"],
      answerIndex: 1,
      explanation: "65% são mulheres: 0,65 × 40 = 26 mulheres."
    },
    generatorType: "porcentagem"
  },
  {
    id: "regra-de-tres",
    tag: "Módulo 04 • Proporcionalidade",
    title: "Regra de Três Simples Direta e Inversa",
    lead: "Resolva problemas envolvendo duas grandezas proporcionais de forma rápida e organizada.",
    body: `
      <p>A <strong>regra de três simples</strong> permite descobrir um valor desconhecido a partir de três valores conhecidos.</p>
      <ul>
        <li><strong>Diretamente proporcional:</strong> quando uma grandeza aumenta, a outra aumenta na mesma razão (multiplica-se cruzado).</li>
        <li><strong>Inversamente proporcional:</strong> quando uma aumenta, a outra diminui (multiplica-se em linha).</li>
      </ul>
      <div class="example-box">
        <span class="example-box__title">Exemplo Resolvido</span>
        <p>Se 3 caixas contêm 45 livros, 5 caixas conterão:<br>
        3x = 45 × 5 → 3x = 225 → <strong>x = 75 livros</strong>.</p>
      </div>
    `,
    quiz: {
      question: "Uma impressora imprime 120 páginas em 4 minutos. Quantas páginas imprimirá em 7 minutos?",
      options: ["180 páginas", "210 páginas", "240 páginas", "200 páginas"],
      answerIndex: 1,
      explanation: "120 ÷ 4 = 30 páginas/minuto. Em 7 minutos: 30 × 7 = 210 páginas."
    },
    generatorType: "proporcao"
  },
  {
    id: "potenciacao",
    tag: "Módulo 05 • Potências e Raízes",
    title: "Potenciação e Radiciação Básica",
    lead: "Conheça as propriedades das potências de mesma base e o cálculo de raízes quadradas exatas.",
    body: `
      <p>Na potência <strong>aⁿ</strong>, multiplicamos a base <strong>a</strong> por ela mesma <strong>n</strong> vezes.</p>
      <div class="formula-box">aᵐ · aⁿ = aᵐ⁺ⁿ &nbsp;&nbsp;|&nbsp;&nbsp; aᵐ ÷ aⁿ = aᵐ⁻ⁿ &nbsp;&nbsp;|&nbsp;&nbsp; a⁰ = 1 (a ≠ 0)</div>
      <div class="example-box">
        <span class="example-box__title">Exemplo Resolvido</span>
        <p>2⁴ + √81 − 7⁰ = 16 + 9 − 1 = <strong>24</strong>.</p>
      </div>
    `,
    quiz: {
      question: "Qual é o valor de (2⁵ × 2³) ÷ 2⁶?",
      options: ["2", "4", "8", "16"],
      answerIndex: 1,
      explanation: "2^(5+3−6) = 2² = 4."
    },
    generatorType: "potencia"
  },
  {
    id: "equacao-1-grau",
    tag: "Módulo 06 • Álgebra Introdutória",
    title: "Equação do 1º Grau com uma Incógnita",
    lead: "Aprenda a isolar a incógnita x e resolver equações lineares do tipo ax + b = c.",
    body: `
      <p>Resolver uma equação do 1º grau significa encontrar o valor numérico de <strong>x</strong> que torna a igualdade verdadeira.</p>
      <div class="example-box">
        <span class="example-box__title">Exemplo Resolvido</span>
        <p>Resolva: <strong>5x − 12 = 2x + 9</strong><br>
        5x − 2x = 9 + 12 → 3x = 21 → <strong>x = 7</strong></p>
      </div>
    `,
    quiz: {
      question: "Qual é a raiz da equação 4(x − 2) = 2x + 6?",
      options: ["x = 5", "x = 7", "x = 4", "x = 8"],
      answerIndex: 1,
      explanation: "4x − 8 = 2x + 6 → 2x = 14 → x = 7."
    },
    generatorType: "equacao1"
  }
];

const state = {
  currentIndex: 0,
  filteredIndices: lessons.map((_, i) => i),
  completedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED) || "[]")),
  streak: Number(localStorage.getItem(STORAGE_KEYS.STREAK) || 0),
  studentName: localStorage.getItem(STORAGE_KEYS.STUDENT_NAME) || "",
  certCode: localStorage.getItem(STORAGE_KEYS.CERT_CODE) || "",
  geminiKey: localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || "",
  geminiModel: localStorage.getItem(STORAGE_KEYS.GEMINI_MODEL) || "gemini-2.5-flash",
  aiHistory: [],
  currentExercise: null,
  exerciseSolved: false,
  fontScale: 1
};

const dom = {
  wrapper: document.getElementById("ava-wrapper"),
  sidebarToggle: document.getElementById("sidebar-toggle"),
  lessonList: document.getElementById("lesson-list"),
  searchInput: document.getElementById("search-input"),
  breadcrumbTopic: document.getElementById("breadcrumb-topic"),
  lessonTag: document.getElementById("lesson-tag"),
  lessonTitle: document.getElementById("lesson-title"),
  lessonLead: document.getElementById("lesson-lead"),
  lessonBody: document.getElementById("lesson-body"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  progressText: document.getElementById("progress-text"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-fill"),
  streakCount: document.getElementById("streak-count"),
  resetBtn: document.getElementById("reset-progress-btn"),
  genDifficulty: document.getElementById("gen-difficulty"),
  genBtn: document.getElementById("gen-exercise-btn"),
  genPrompt: document.getElementById("gen-prompt"),
  genForm: document.getElementById("gen-form"),
  genInput: document.getElementById("gen-input"),
  genFeedback: document.getElementById("gen-feedback"),
  modal: document.getElementById("completion-modal"),
  openCertBtn: document.getElementById("open-cert-btn"),
  studentNameInput: document.getElementById("student-name-input"),
  updateCertNameBtn: document.getElementById("update-cert-name-btn"),
  certStudentName: document.getElementById("cert-student-name"),
  certDate: document.getElementById("cert-date"),
  certCode: document.getElementById("cert-code"),
  printCertBtn: document.getElementById("print-cert-btn"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  contrastBtn: document.getElementById("a11y-contrast-btn"),
  readerBtn: document.getElementById("a11y-reader-btn"),
  assistantWidget: document.getElementById("assistant-widget"),
  closeAssistantBtn: document.getElementById("close-assistant-btn"),
  aiFab: document.getElementById("ai-tutor-fab"),
  aiPanel: document.getElementById("ai-tutor-panel"),
  aiContextBadge: document.getElementById("ai-context-badge"),
  aiSettingsToggle: document.getElementById("ai-settings-toggle"),
  aiKeyBox: document.getElementById("ai-key-box"),
  aiApiKeyInput: document.getElementById("ai-api-key-input"),
  aiModelSelect: document.getElementById("ai-model-select"),
  aiSaveKeyBtn: document.getElementById("ai-save-key-btn"),
  aiClearBtn: document.getElementById("ai-clear-btn"),
  aiCloseBtn: document.getElementById("ai-close-btn"),
  aiMessages: document.getElementById("ai-messages"),
  aiForm: document.getElementById("ai-form"),
  aiInput: document.getElementById("ai-input"),
  aiSendBtn: document.getElementById("ai-send-btn")
};

/* Menu Lateral Retrátil (Botão Hambúrguer - Desktop e Mobile) */
const mobileQuery = window.matchMedia("(max-width: 860px)");

function closeMobileSidebar() {
  dom.wrapper.classList.remove("ava-wrapper--mobile-open");
}

dom.sidebarToggle.addEventListener("click", () => {
  if (mobileQuery.matches) {
    dom.wrapper.classList.toggle("ava-wrapper--mobile-open");
  } else {
    dom.wrapper.classList.toggle("ava-wrapper--collapsed");
  }
});

dom.wrapper.addEventListener("click", (e) => {
  if (mobileQuery.matches && e.target === dom.wrapper) {
    closeMobileSidebar();
  }
});

/* Acessibilidade (Alto Contraste / Tema Escuro + Tamanho de Fonte) */
dom.contrastBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
});

dom.readerBtn.addEventListener("click", () => {
  dom.assistantWidget.hidden = !dom.assistantWidget.hidden;
});

dom.closeAssistantBtn.addEventListener("click", () => {
  dom.assistantWidget.hidden = true;
});

document.getElementById("font-increase").addEventListener("click", () => {
  state.fontScale = Math.min(1.25, +(state.fontScale + 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", state.fontScale);
});

document.getElementById("font-decrease").addEventListener("click", () => {
  state.fontScale = Math.max(0.85, +(state.fontScale - 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", state.fontScale);
});

document.getElementById("font-reset").addEventListener("click", () => {
  state.fontScale = 1;
  document.documentElement.style.setProperty("--font-scale", 1);
});

/* Atalhos do Menu Lateral */
document.getElementById("nav-practice-btn").addEventListener("click", () => {
  closeMobileSidebar();
  document.getElementById("practice-section").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("nav-home-btn").addEventListener("click", () => {
  closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Gerador de Exercícios */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildRandomExercise(type, difficulty = "medium") {
  if (type === "ordem") {
    const a = randInt(10, difficulty === "hard" ? 60 : 25);
    const b = randInt(2, 6);
    const c = randInt(2, 5);
    const d = randInt(1, 5);
    const answer = a + b * (c + d);
    return {
      prompt: `Resolva: ${a} + ${b} × (${c} + ${d})`,
      answer,
      explanation: `Parênteses: ${c + d}; multiplicação: ${b * (c + d)}; soma final: ${answer}.`
    };
  }
  if (type === "divisao_exata") {
    const divisor = randInt(2, difficulty === "easy" ? 6 : 14);
    const quociente = randInt(3, 15);
    const dividendo = divisor * quociente;
    return {
      prompt: `Simplifique a fração inteira: ${dividendo}/${divisor}`,
      answer: quociente,
      explanation: `${dividendo} ÷ ${divisor} = ${quociente}.`
    };
  }
  if (type === "porcentagem") {
    const pct = [10, 20, 25, 50][randInt(0, 3)];
    const base = randInt(2, 20) * 10;
    const answer = (pct / 100) * base;
    return {
      prompt: `Calcule ${pct}% de ${base}:`,
      answer,
      explanation: `(${pct} ÷ 100) × ${base} = ${answer}.`
    };
  }
  if (type === "potencia") {
    const base = randInt(2, 8);
    const exp = difficulty === "easy" ? 2 : 3;
    const extra = randInt(1, 10);
    const answer = Math.pow(base, exp) + extra;
    return {
      prompt: `Calcule: ${base}${exp === 2 ? "²" : "³"} + ${extra}`,
      answer,
      explanation: `${Math.pow(base, exp)} + ${extra} = ${answer}.`
    };
  }
  if (type === "equacao1") {
    const a = randInt(2, 8);
    const x = randInt(2, 12);
    const b = randInt(3, 18);
    const c = a * x + b;
    return {
      prompt: `Encontre x: ${a}x + ${b} = ${c}`,
      answer: x,
      explanation: `${a}x = ${c - b} → x = ${x}.`
    };
  }
  const unit = randInt(4, 16);
  const q1 = randInt(2, 5);
  const q2 = randInt(6, 12);
  return {
    prompt: `Se ${q1} itens custam R$ ${unit * q1}, quanto custam ${q2} itens?`,
    answer: unit * q2,
    explanation: `Cada item custa R$ ${unit}. Logo, ${q2} × ${unit} = R$ ${unit * q2}.`
  };
}

function generateAndRenderExercise(focus = false) {
  const lesson = lessons[state.currentIndex];
  state.currentExercise = buildRandomExercise(lesson.generatorType, dom.genDifficulty.value);
  state.exerciseSolved = false;
  dom.genPrompt.textContent = state.currentExercise.prompt;
  dom.genInput.value = "";
  dom.genFeedback.className = "ava-feedback";
  if (focus) dom.genInput.focus();
}

/* =========================================
   AGENTE TUTOR DE IA (CONTEXTUAL AO AVA)
   ========================================= */
function formatAiText(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

function appendAiMessage(sender, text, isLoading = false) {
  const div = document.createElement("div");
  div.className = `ai-msg ai-msg--${sender}${isLoading ? " ai-msg--loading" : ""}`;
  div.innerHTML = formatAiText(text);
  dom.aiMessages.appendChild(div);
  dom.aiMessages.scrollTop = dom.aiMessages.scrollHeight;
  return div;
}

function initAiTutorWelcome() {
  dom.aiMessages.innerHTML = "";
  const lesson = lessons[state.currentIndex];
  appendAiMessage(
    "bot",
    `Olá! Sou seu Tutor de Matemática do AVA (${state.geminiModel}). Estou acompanhando o assunto **${lesson.title.split(":")[0]}**. Como posso ajudar?`
  );
  if (!state.geminiKey) {
    dom.aiApiKeyInput.value = "";
    dom.aiModelSelect.value = state.geminiModel;
    dom.aiKeyBox.hidden = false;
  }
}

async function askAiTutor(userQuestion) {
  if (!state.geminiKey) {
    dom.aiModelSelect.value = state.geminiModel;
    dom.aiKeyBox.hidden = false;
    appendAiMessage("bot", "Para ativar as respostas da IA, cole sua **Chave da Gemini API** no campo acima e clique em **Salvar**.");
    return;
  }

  const lesson = lessons[state.currentIndex];
  const exercisePrompt = state.currentExercise ? state.currentExercise.prompt : "Nenhum";
  const systemPrompt = `
Você é o Tutor Virtual de Matemática Básica do AVA (Ambiente Virtual de Aprendizagem).
Contexto atual da tela do estudante:
- Assunto ativo: ${lesson.title} (${lesson.tag})
- Objetivo do módulo: ${lesson.lead}
- Questão do quiz do módulo: ${lesson.quiz.question}
- Exercício atual exibido no simulador: ${exercisePrompt}

Diretrizes pedagógicas:
1. Responda sempre em português do Brasil, de forma clara, acolhedora e objetiva.
2. Explique cálculos em passos numerados simples.
3. Se o estudante perguntar a resposta direta do quiz ou do exercício atual do simulador, oriente o raciocínio e dê dicas passo a passo antes de revelar o resultado final.
  `.trim();

  appendAiMessage("user", userQuestion);
  state.aiHistory.push({ role: "user", parts: [{ text: userQuestion }] });

  const loadingBubble = appendAiMessage("bot", "Analisando sua dúvida...", true);
  dom.aiSendBtn.disabled = true;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.geminiModel)}:generateContent?key=${encodeURIComponent(state.geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: state.aiHistory.slice(-8)
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || "Falha ao consultar a API.");
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Não consegui formular uma resposta agora.";
    loadingBubble.classList.remove("ai-msg--loading");
    loadingBubble.innerHTML = formatAiText(reply);
    state.aiHistory.push({ role: "model", parts: [{ text: reply }] });
  } catch (err) {
    loadingBubble.classList.remove("ai-msg--loading");
    loadingBubble.innerHTML = `<strong>Erro ao conectar com o Tutor IA (${state.geminiModel}):</strong> ${formatAiText(err.message)}. Você pode trocar o modelo (ex.: <strong>gemini-2.5-flash-lite</strong>) ou verificar sua chave no ícone de chave acima.`;
    state.aiHistory.pop();
  } finally {
    dom.aiSendBtn.disabled = false;
    dom.aiMessages.scrollTop = dom.aiMessages.scrollHeight;
  }
}

dom.aiFab.addEventListener("click", () => {
  dom.aiPanel.hidden = !dom.aiPanel.hidden;
  if (!dom.aiPanel.hidden) {
    if (dom.aiMessages.children.length === 0) initAiTutorWelcome();
    dom.aiInput.focus();
  }
});

dom.aiCloseBtn.addEventListener("click", () => {
  dom.aiPanel.hidden = true;
});

dom.aiSettingsToggle.addEventListener("click", () => {
  dom.aiKeyBox.hidden = !dom.aiKeyBox.hidden;
  if (!dom.aiKeyBox.hidden) {
    dom.aiApiKeyInput.value = state.geminiKey;
    dom.aiModelSelect.value = state.geminiModel;
    dom.aiApiKeyInput.focus();
  }
});

dom.aiSaveKeyBtn.addEventListener("click", () => {
  state.geminiKey = dom.aiApiKeyInput.value.trim();
  state.geminiModel = dom.aiModelSelect.value;
  localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, state.geminiKey);
  localStorage.setItem(STORAGE_KEYS.GEMINI_MODEL, state.geminiModel);
  dom.aiKeyBox.hidden = true;
  appendAiMessage(
    "bot",
    state.geminiKey
      ? `Configuração salva! Usando o modelo **${state.geminiModel}**. Pode enviar sua dúvida.`
      : "Chave removida."
  );
});

dom.aiClearBtn.addEventListener("click", () => {
  state.aiHistory = [];
  initAiTutorWelcome();
});

dom.aiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const question = dom.aiInput.value.trim();
  if (!question) return;
  dom.aiInput.value = "";
  askAiTutor(question);
});

document.querySelectorAll(".ai-quick-prompts button").forEach((btn) => {
  btn.addEventListener("click", () => {
    askAiTutor(btn.dataset.prompt);
  });
});

/* Certificado de Conclusão (2 Páginas em Paisagem) */
function generateValidationCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "AVA-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function renderCertificateSyllabus() {
  const tbody = document.getElementById("cert-syllabus-body");
  if (!tbody) return;
  const hours = ["3h", "4h", "3h", "3h", "3h", "4h"];
  tbody.innerHTML = lessons
    .map((lesson, idx) => `
      <tr>
        <td><strong>0${idx + 1}</strong></td>
        <td>${lesson.title}</td>
        <td>${lesson.lead}</td>
        <td>${hours[idx] || "3h"}</td>
      </tr>
    `)
    .join("");
}

function openCertificateModal() {
  if (!state.certCode) {
    state.certCode = generateValidationCode();
    localStorage.setItem(STORAGE_KEYS.CERT_CODE, state.certCode);
  }
  const today = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const displayName = state.studentName.trim() || "Estudante do AVA";
  dom.certDate.textContent = today;
  dom.certCode.textContent = state.certCode;
  document.getElementById("cert-code-back").textContent = state.certCode;
  dom.studentNameInput.value = state.studentName;
  dom.certStudentName.textContent = displayName;
  document.getElementById("cert-student-name-back").textContent = displayName;
  renderCertificateSyllabus();
  dom.modal.showModal();
}

function applyStudentName() {
  const name = dom.studentNameInput.value.trim();
  const displayName = name || "Estudante do AVA";
  state.studentName = name;
  localStorage.setItem(STORAGE_KEYS.STUDENT_NAME, name);
  dom.certStudentName.textContent = displayName;
  document.getElementById("cert-student-name-back").textContent = displayName;
}

dom.updateCertNameBtn.addEventListener("click", applyStudentName);
dom.studentNameInput.addEventListener("input", applyStudentName);
dom.openCertBtn.addEventListener("click", openCertificateModal);
dom.printCertBtn.addEventListener("click", () => {
  applyStudentName();
  window.print();
});

/* Renderização */
function renderSidebar() {
  dom.lessonList.innerHTML = "";
  state.filteredIndices.forEach(idx => {
    const lesson = lessons[idx];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `ava-lesson-link ${idx === state.currentIndex ? "ava-lesson-link--active" : ""}`;
    const done = state.completedIds.has(lesson.id);
    btn.innerHTML = `
      <span>${idx + 1}. ${lesson.title.split(":")[0]}</span>
      <span class="ava-lesson-check ${done ? "ava-lesson-check--done" : ""}">${done ? "✓" : "Abrir"}</span>
    `;
    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      renderSidebar();
      renderLesson();
      closeMobileSidebar();
    });
    dom.lessonList.appendChild(btn);
  });
}

function renderLesson() {
  const lesson = lessons[state.currentIndex];
  dom.lessonTag.textContent = lesson.tag;
  dom.breadcrumbTopic.textContent = lesson.title.split(":")[0];
  dom.lessonTitle.textContent = lesson.title;
  dom.lessonLead.textContent = lesson.lead;
  dom.lessonBody.innerHTML = lesson.body;
  dom.aiContextBadge.textContent = `${lesson.tag.split("•")[0].trim()} • ${lesson.title.split(":")[0]}`;

  dom.quizQuestion.textContent = lesson.quiz.question;
  dom.quizOptions.innerHTML = "";
  dom.quizFeedback.className = "ava-feedback";

  lesson.quiz.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const ok = optIdx === lesson.quiz.answerIndex;
      if (ok) {
        const wasDone = state.completedIds.has(lesson.id);
        state.completedIds.add(lesson.id);
        saveState();
        updateProgressUI();
        renderSidebar();
        dom.quizFeedback.className = "ava-feedback ava-feedback--ok";
        dom.quizFeedback.innerHTML = `<strong>Correto!</strong> ${lesson.quiz.explanation}`;
        if (!wasDone && state.completedIds.size === lessons.length) {
          openCertificateModal();
        }
      } else {
        dom.quizFeedback.className = "ava-feedback ava-feedback--err";
        dom.quizFeedback.innerHTML = `<strong>Incorreto.</strong> ${lesson.quiz.explanation}`;
      }
    });
    dom.quizOptions.appendChild(btn);
  });

  dom.prevBtn.disabled = state.currentIndex === 0;
  dom.nextBtn.disabled = state.currentIndex === lessons.length - 1;
  generateAndRenderExercise(false);
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify([...state.completedIds]));
  localStorage.setItem(STORAGE_KEYS.STREAK, String(state.streak));
}

function updateProgressUI() {
  const total = lessons.length;
  const done = state.completedIds.size;
  const pct = Math.round((done / total) * 100);
  dom.progressText.textContent = `${done} de ${total} assuntos concluídos`;
  dom.progressPercent.textContent = `${pct}%`;
  dom.progressFill.style.width = `${pct}%`;
  dom.streakCount.textContent = state.streak;
  dom.openCertBtn.hidden = done < total;
}

dom.searchInput.addEventListener("input", () => {
  const q = dom.searchInput.value.trim().toLowerCase();
  state.filteredIndices = lessons
    .map((l, i) => ({ l, i }))
    .filter(({ l }) => !q || l.title.toLowerCase().includes(q) || l.lead.toLowerCase().includes(q))
    .map(item => item.i);
  renderSidebar();
});

dom.genBtn.addEventListener("click", () => generateAndRenderExercise(true));
dom.genDifficulty.addEventListener("change", () => generateAndRenderExercise(true));

dom.genForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = Number(dom.genInput.value);
  const ok = Math.abs(val - state.currentExercise.answer) < 1e-6;
  if (ok) {
    if (!state.exerciseSolved) {
      state.streak++;
      state.exerciseSolved = true;
      saveState();
      updateProgressUI();
    }
    dom.genFeedback.className = "ava-feedback ava-feedback--ok";
    dom.genFeedback.innerHTML = `<strong>Acertou!</strong> ${state.currentExercise.explanation}`;
  } else {
    state.streak = 0;
    saveState();
    updateProgressUI();
    dom.genFeedback.className = "ava-feedback ava-feedback--err";
    dom.genFeedback.innerHTML = `<strong>Resposta esperada: ${state.currentExercise.answer}.</strong> ${state.currentExercise.explanation}`;
  }
});

dom.prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderSidebar();
    renderLesson();
  }
});

dom.nextBtn.addEventListener("click", () => {
  if (state.currentIndex < lessons.length - 1) {
    state.currentIndex++;
    renderSidebar();
    renderLesson();
  }
});

dom.resetBtn.addEventListener("click", () => {
  if (!confirm("Deseja zerar todo o seu progresso no AVA?")) return;
  state.completedIds.clear();
  state.streak = 0;
  state.certCode = "";
  localStorage.removeItem(STORAGE_KEYS.CERT_CODE);
  saveState();
  updateProgressUI();
  renderSidebar();
});

dom.closeModalBtn.addEventListener("click", () => dom.modal.close());

/* Inicialização */
const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
updateProgressUI();
renderSidebar();
renderLesson();