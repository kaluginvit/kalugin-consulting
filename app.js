(() => {
  const questions = [
    {
      id: "closing",
      title: "1. К какому числу собирается управленческая отчётность за прошлый месяц?",
      options: [
        { label: "До 5–7 числа", pts: 2 },
        { label: "К 15–25 числу", pts: 1 },
        { label: "Нерегулярно / нет срока", pts: 0 }
      ]
    },
    {
      id: "reports",
      title: "2. Какие отчёты связаны единой методологией и планом счетов?",
      options: [
        { label: "ДДС + ОПиУ + Баланс", pts: 2 },
        { label: "Только ДДС / касса", pts: 1 },
        { label: "Разрозненные таблицы", pts: 0 }
      ]
    },
    {
      id: "cashflow",
      title: "3. Есть ли платёжный календарь и контроль кассовых разрывов?",
      options: [
        { label: "Да, на 4–8 недель вперёд", pts: 2 },
        { label: "В ручном режиме", pts: 1 },
        { label: "Узнаём по факту на счёте", pts: 0 }
      ]
    },
    {
      id: "margin",
      title: "4. Насколько точно видна чистая маржа по направлениям и проектам?",
      options: [
        { label: "До детали по статьям", pts: 2 },
        { label: "Приблизительно в среднем", pts: 1 },
        { label: "Не разделяется", pts: 0 }
      ]
    },
    {
      id: "methodology",
      title: "5. Зафиксированы ли учётная политика и регламент закрытия периода?",
      options: [
        { label: "Да, команда работает по ним", pts: 2 },
        { label: "Договорённости «в голове»", pts: 1 },
        { label: "Правила постоянно меняются", pts: 0 }
      ]
    },
    {
      id: "ai",
      title: "6. Какая доля ручной рутины в сверках, разноске и пояснениях к отчётам?",
      options: [
        { label: "Автоматизирована / есть AI", pts: 2 },
        { label: "Много ручной проверки", pts: 1 },
        { label: "Почти всё вручную в Excel", pts: 0 }
      ]
    }
  ];

  const answers = {
    closing: 1,
    reports: 1,
    cashflow: 1,
    margin: 0,
    methodology: 1,
    ai: 0
  };

  const qContainer = document.getElementById("diag-questions");
  const scoreEl = document.getElementById("diag-score");
  const fillEl = document.getElementById("diag-fill");
  const badgeEl = document.getElementById("diag-badge");
  const summaryEl = document.getElementById("diag-summary");
  const recTitleEl = document.getElementById("diag-rec-title");
  const recTextEl = document.getElementById("diag-rec-text");

  function renderQuestions() {
    if (!qContainer) return;
    qContainer.innerHTML = "";
    questions.forEach((q) => {
      const card = document.createElement("div");
      card.className = "q-card";
      const title = document.createElement("div");
      title.className = "q-title";
      title.textContent = q.title;
      card.appendChild(title);

      const opts = document.createElement("div");
      opts.className = "q-options";
      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "q-btn" + (answers[q.id] === opt.pts ? " active" : "");
        btn.textContent = opt.label;
        btn.addEventListener("click", () => {
          answers[q.id] = opt.pts;
          renderQuestions();
          updateScore();
        });
        opts.appendChild(btn);
      });
      card.appendChild(opts);
      qContainer.appendChild(card);
    });
  }

  function updateScore() {
    const total = Object.values(answers).reduce((acc, v) => acc + v, 0);
    const pct = Math.round((total / 12) * 100);
    scoreEl.textContent = `${pct}%`;
    fillEl.style.width = `${pct}%`;

    if (pct <= 40) {
      badgeEl.textContent = "Высокий риск слепых зон";
      summaryEl.textContent = "Отчётность не даёт надёжной опоры: велик риск кассовых разрывов и искажения прибыли.";
      recTitleEl.textContent = "Рекомендуемый шаг 1: Экспресс-аудит учёта";
      recTextEl.textContent = "За 5–10 рабочих дней выявим разрывы между 1С, банками и таблицами и дадим дорожную карту постановки учёта.";
    } else if (pct <= 75) {
      badgeEl.textContent = "Фрагментарный учёт";
      summaryEl.textContent = "Базовые данные есть, но нет единой методологии и связки трёх отчётов без ручных правок.";
      recTitleEl.textContent = "Рекомендуемый шаг: Постановка управленческого учёта под ключ";
      recTextEl.textContent = "Свяжем ДДС, ОПиУ и управленческий баланс единым планом счетов, платёжным календарем и регламентом закрытия к 7-му числу.";
    } else {
      badgeEl.textContent = "Готово к масштабированию и AI";
      summaryEl.textContent = "Методология выстроена; главный резерв роста — снятие рутины со специалистов и ускорение аналитики.";
      recTitleEl.textContent = "Рекомендуемый шаг: ИИ-трансформация учётной функции";
      recTextEl.textContent = "Внедрим AI-классификацию операций, поиск аномалий и автосборку управленческих пояснений под контролем формул.";
    }
  }

  // Dashboard model scenarios (clearly illustrative demo figures)
  const scenarios = {
    b2b: {
      note: "Демо-модель: производственно-сервисная B2B-компания (до и после постановки ДДС/ОПиУ/Баланса)",
      kpis: [
        { label: "Выручка (период, ОПиУ)", val: "42,8 млн ₽", delta: "+14% к базовому кварталу" },
        { label: "Чистая прибыль (метод начисления)", val: "6,4 млн ₽", delta: "Рентабельность 15,0%" },
        { label: "Чистый денежный поток (ДДС)", val: "4,1 млн ₽", delta: "Разница в дебиторке: 2,3 млн ₽" },
        { label: "Срок закрытия периода", val: "6 раб. дней", delta: "Было 19 дней до внедрения" }
      ],
      series: [
        { m: "Июн", dds: 2.1, opiu: 3.8 },
        { m: "Июл", dds: 1.4, opiu: 4.2 },
        { m: "Авг", dds: 3.9, opiu: 4.5 },
        { m: "Сен", dds: 2.8, opiu: 5.1 },
        { m: "Окт", dds: 4.6, opiu: 5.8 },
        { m: "Ноя", dds: 4.1, opiu: 6.4 }
      ],
      rows: [
        ["Выручка по отгрузкам", "42 800", "Начисление (ОПиУ)"],
        ["Поступления от клиентов", "38 950", "Касса (ДДС)"],
        ["Прямые расходы и ФОТ", "-28 400", "Статьи 1–4"],
        ["Итого: Прибыль vs Остаток", "6 400 / 4 100", "Разница в оборотке"]
      ]
    },
    ai: {
      note: "Демо-модель: эффект ИИ-трансформации учётной функции (месячный цикл финансового отдела)",
      kpis: [
        { label: "Разбор и классификация выписок", val: "1,5 ч / мес", delta: "Сокращение рутины с 14 часов" },
        { label: "Сверка расхождений и аномалий", val: "99,2%", delta: "Автопроверка 100% проводок" },
        { label: "Подготовка пояснений к ОПиУ", val: "25 минут", delta: "Черновик дайджеста для CEO" },
        { label: "Высвобождение времени команды", val: "+38 ч / мес", delta: "Перевод на финмодели и маржу" }
      ],
      series: [
        { m: "Июн", dds: 5.4, opiu: 6.8 },
        { m: "Июл", dds: 5.0, opiu: 6.5 },
        { m: "Авг", dds: 3.4, opiu: 4.8 },
        { m: "Сен", dds: 2.6, opiu: 3.9 },
        { m: "Окт", dds: 2.1, opiu: 3.2 },
        { m: "Ноя", dds: 1.8, opiu: 2.9 }
      ],
      rows: [
        ["Классификация затрат", "14 ч → 1,5 ч", "AI + справочник статей"],
        ["Контроль аномалий ДДС", "6 ч → 0,5 ч", "Правила + автосверка"],
        ["Дайджест собственнику", "5 ч → 0,5 ч", "Сводка отклонений"],
        ["Контроль точности", "100% формул", "Без генерации цифр наугад"]
      ]
    }
  };

  function renderDashboard(key) {
    const data = scenarios[key];
    if (!data) return;
    document.getElementById("dash-note").textContent = data.note;

    const kpiGrid = document.getElementById("kpi-grid");
    kpiGrid.innerHTML = data.kpis
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-val tnum">${k.val}</div>
        <div class="kpi-delta">${k.delta}</div>
      </div>`
      )
      .join("");

    const tbody = document.getElementById("dash-tbody");
    tbody.innerHTML = data.rows
      .map(
        (r) => `
      <tr>
        <td>${r[0]}</td>
        <td class="num tnum"><strong>${r[1]}</strong></td>
        <td>${r[2]}</td>
      </tr>`
      )
      .join("");

    const chart = document.getElementById("dash-chart");
    const maxVal = Math.max(...data.series.flatMap((s) => [s.dds, s.opiu])) * 1.15;
    const w = 520;
    const h = 210;
    const padL = 34;
    const padB = 28;
    const plotH = h - padB - 16;
    const step = (w - padL - 16) / data.series.length;

    const bars = data.series
      .map((s, idx) => {
        const x = padL + idx * step + 10;
        const h1 = (s.dds / maxVal) * plotH;
        const h2 = (s.opiu / maxVal) * plotH;
        const y1 = 16 + (plotH - h1);
        const y2 = 16 + (plotH - h2);
        return `
          <rect x="${x}" y="${y1.toFixed(1)}" width="18" height="${h1.toFixed(1)}" rx="3" fill="#0F172A" />
          <rect x="${x + 22}" y="${y2.toFixed(1)}" width="18" height="${h2.toFixed(1)}" rx="3" fill="#C5A059" />
          <text x="${x + 20}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748B">${s.m}</text>
        `;
      })
      .join("");

    chart.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="210" role="img" aria-label="Модельный график">
        <line x1="${padL}" y1="${16 + plotH}" x2="${w - 8}" y2="${16 + plotH}" stroke="#CBD5E1" stroke-width="1"/>
        <line x1="${padL}" y1="16" x2="${w - 8}" y2="16" stroke="#E2E8F0" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="${padL}" y1="${16 + plotH / 2}" x2="${w - 8}" y2="${16 + plotH / 2}" stroke="#E2E8F0" stroke-dasharray="3 3" stroke-width="1"/>
        ${bars}
      </svg>
    `;
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDashboard(btn.dataset.scenario);
    });
  });

  renderQuestions();
  updateScore();
  renderDashboard("b2b");
})();
