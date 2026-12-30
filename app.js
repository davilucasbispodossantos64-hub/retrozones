let currentConsole = "PSP";

const titles = {
  PSP: "PlayStation Portable",
  PS1: "PlayStation 1",
  PS2: "PlayStation 2",
  "Nintendo 64": "Nintendo 64"
};

document.querySelectorAll("[data-console]").forEach(button => {
  button.addEventListener("click", () => {
    currentConsole = button.dataset.console;
    document.getElementById("console-title").textContent =
      titles[currentConsole];

    document.getElementById("console-desc").textContent =
      "Sua biblioteca de " + titles[currentConsole] + ".";
  });
});

document.getElementById("open-emulator").onclick = () => {
  if (currentConsole === "PSP") {
    location.href =
      "intent://#Intent;package=org.ppsspp.ppsspp;end";
  } else {
    alert("Abra o emulador correspondente.");
  }
};

document.getElementById("add-game").onclick = () => {
  document.getElementById("game-file").click();
};

document.getElementById("game-file").onchange = event => {
  const file = event.target.files[0];
  if (!file) return;

  const game = document.createElement("p");
  game.textContent = file.name;
  document.getElementById("games").appendChild(game);
};
