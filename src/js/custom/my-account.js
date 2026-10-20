const removePlayerModal = document.getElementById("removePlayerModal");

if (removePlayerModal) {
  removePlayerModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;
    const playerName = button?.getAttribute("data-player-name") || "";

    const nameElement = removePlayerModal.querySelector(
      ".js-remove-player-name"
    );

    if (nameElement) {
      nameElement.textContent = playerName;
    }
  });
}
