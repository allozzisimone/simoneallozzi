(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Chiudi il menu" : "Apri il menu");
      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Apri il menu");
        menuButton.textContent = "☰";
      });
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", (event) => {
      const action = form.getAttribute("action") || "";
      if (action.includes("INSERISCI_LA_TUA_EMAIL")) {
        event.preventDefault();
        if (formNote) {
          formNote.textContent = "Modulo non ancora attivo: prima della pubblicazione inserisci l’indirizzo email destinatario nell’attributo action del modulo.";
          formNote.setAttribute("role", "alert");
        }
        return;
      }

      if (formNote) formNote.textContent = "Invio della richiesta in corso…";
    });
  }
})();
