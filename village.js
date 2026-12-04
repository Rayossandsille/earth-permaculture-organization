(() => {
  const section = document.querySelector("#village");
  if (!section) return;

  const picks = [...section.querySelectorAll("[data-time]")];
  const scenes = [...section.querySelectorAll("[data-scene]")];
  const answers = [...section.querySelectorAll("[data-answer]")];
  const feedback = section.querySelector("[data-answer-status]");

  function showScene(key) {
    for (const scene of scenes) scene.hidden = scene.dataset.scene !== key;
    for (const pick of picks) pick.setAttribute("aria-pressed", String(pick.dataset.time === key));
  }

  for (const pick of picks) pick.addEventListener("click", () => showScene(pick.dataset.time));
  for (const answer of answers) {
    answer.addEventListener("click", () => {
      for (const choice of answers) choice.setAttribute("aria-pressed", String(choice === answer));
      feedback.textContent = section.querySelector('[data-answer-copy="' + answer.dataset.answer + '"]').textContent;
    });
  }

  showScene("morning");
  section.querySelector(".village-day").setAttribute("data-interactive", "");
  for (const control of section.querySelectorAll("[data-village-controls]")) control.hidden = false;
})();
