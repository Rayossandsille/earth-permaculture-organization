(() => {
  const section = document.querySelector("#village");
  if (!section) return;

  const picks = [...section.querySelectorAll("[data-time]")];
  const scenes = [...section.querySelectorAll("[data-scene]")];

  function showScene(key) {
    for (const scene of scenes) scene.hidden = scene.dataset.scene !== key;
    for (const pick of picks) pick.setAttribute("aria-pressed", String(pick.dataset.time === key));
  }

  for (const pick of picks) pick.addEventListener("click", () => showScene(pick.dataset.time));

  showScene("morning");
  section.querySelector(".village-day").setAttribute("data-interactive", "");
  for (const control of section.querySelectorAll("[data-village-controls]")) control.hidden = false;
})();
