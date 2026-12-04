const door = document.querySelector("#reggae-door");
const trigger = document.querySelector("#reggae-trigger");
const password = document.querySelector("#reggae-password");
const message = document.querySelector("#reggae-message");

if (typeof door.showModal === "function") {
  trigger.hidden = false;

  const hintButton = document.querySelector("#reggae-hint-button");
  const hint = document.querySelector("#reggae-hint");
  if (hintButton && hint) {
    hintButton.hidden = false;
    hintButton.addEventListener("click", () => {
      hint.hidden = !hint.hidden;
      hintButton.setAttribute("aria-expanded", String(!hint.hidden));
    });
  }

  trigger.addEventListener("click", () => door.showModal());
  door.querySelector("#reggae-close").addEventListener("click", () => door.close());
  door.addEventListener("close", () => {
    password.value = "";
    message.textContent = "";
    if (hintButton && hint) {
      hint.hidden = true;
      hintButton.setAttribute("aria-expanded", "false");
    }
    trigger.focus();
  });
  password.addEventListener("input", () => {
    message.textContent = "";
  });
  door.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (password.value.trim() === "rastandem") {
      try {
        window.localStorage.setItem("epo-record-bonus-v1", "1");
      } catch {
        // The Reggae article still opens when storage is unavailable.
      }
      window.location.assign("https://de.wikipedia.org/wiki/Reggae");
      return;
    }
    message.textContent = message.dataset.wrong;
    password.select();
  });
}
