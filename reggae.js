const door = document.querySelector("#reggae-door");
const trigger = document.querySelector("#reggae-trigger");
const password = document.querySelector("#reggae-password");
const message = document.querySelector("#reggae-message");

if (typeof door.showModal === "function") {
  trigger.hidden = false;
  trigger.addEventListener("click", () => door.showModal());
  door.querySelector("#reggae-close").addEventListener("click", () => door.close());
  door.addEventListener("close", () => {
    password.value = "";
    message.textContent = "";
    trigger.focus();
  });
  password.addEventListener("input", () => {
    message.textContent = "";
  });
  door.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (password.value.trim() === "rastatamdem") {
      window.location.assign("https://de.wikipedia.org/wiki/Reggae");
      return;
    }
    message.textContent = message.dataset.wrong;
    password.select();
  });
}
