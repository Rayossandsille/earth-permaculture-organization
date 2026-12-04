(() => {
  const section = document.querySelector("#village");
  if (!section) return;

  const key = "epo-records-v1";
  const crate = section.querySelector("#record-crate");
  const recordSun = section.querySelector("[data-record-sun]");
  const records = [...crate.querySelectorAll("[data-record]")];
  const buttons = [...section.querySelectorAll("[data-collect]")];
  const progress = crate.querySelector("[data-record-count]");
  const picks = [...section.querySelectorAll("[data-time]")];
  const scenes = [...section.querySelectorAll("[data-scene]")];
  const answers = [...section.querySelectorAll("[data-answer]")];
  const reward = section.querySelector("[data-challenge-reward]");
  const feedback = section.querySelector("[data-answer-status]");
  const bonusRecord = crate.querySelector("[data-bonus-record]");
  const collected = new Set();

  function loadRecords() {
    try {
      const stored = JSON.parse(window.localStorage.getItem(key) || "[]");
      if (Array.isArray(stored)) for (const id of stored) collected.add(id);
      if (window.localStorage.getItem("epo-record-bonus-v1") === "1") collected.add("perry");
    } catch {
      // Visitors can still collect during this visit if storage is unavailable.
    }
  }

  function showRecords() {
    let count = 0;
    let total = 0;
    for (const record of records) {
      const unlocked = collected.has(record.dataset.record);
      if (record === bonusRecord) record.hidden = !unlocked;
      else {
        total += 1;
        if (unlocked) count += 1;
      }
      record.classList.toggle("is-collected", unlocked);
      record.querySelector("[data-record-empty]").hidden = unlocked;
      record.querySelector("[data-record-details]").hidden = !unlocked;
    }
    for (const button of buttons) {
      if (collected.has(button.dataset.collect)) {
        button.textContent = crate.dataset.found;
        button.setAttribute("aria-disabled", "true");
      }
    }
    progress.textContent = crate.dataset.count.replace("{n}", count).replace("{total}", total);
    if (collected.has("perry")) progress.textContent += " · " + crate.dataset.bonus;
  }

  function showScene(key) {
    for (const scene of scenes) scene.hidden = scene.dataset.scene !== key;
    for (const pick of picks) pick.setAttribute("aria-pressed", String(pick.dataset.time === key));
  }

  for (const pick of picks) pick.addEventListener("click", () => showScene(pick.dataset.time));
  for (const answer of answers) {
    answer.addEventListener("click", () => {
      for (const choice of answers) choice.setAttribute("aria-pressed", String(choice === answer));
      feedback.textContent = section.querySelector('[data-answer-copy="' + answer.dataset.answer + '"]').textContent;
      reward.hidden = answer.dataset.answer !== "0";
    });
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (collected.has(button.dataset.collect)) return;
      collected.add(button.dataset.collect);
      try {
        window.localStorage.setItem(key, JSON.stringify([...collected]));
      } catch {
        // The current selection still works without browser storage.
      }
      showRecords();
    });
  }
  if (recordSun) {
    recordSun.addEventListener("click", () => {
      crate.hidden = !crate.hidden;
      recordSun.setAttribute("aria-expanded", String(!crate.hidden));
    });
    recordSun.hidden = false;
  }
  loadRecords();
  showRecords();
  showScene("morning");
  section.querySelector(".village-day").setAttribute("data-interactive", "");
  for (const control of section.querySelectorAll("[data-village-controls]")) control.hidden = false;
  window.addEventListener("pageshow", () => {
    loadRecords();
    showRecords();
  });
})();
