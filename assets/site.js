document.querySelectorAll(".menu-toggle").forEach((toggle) => {
  const nav = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!nav) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
});

document.querySelectorAll("[data-copy-email]").forEach((button) => {
  button.addEventListener("click", async () => {
    const email = button.getAttribute("data-copy-email");
    const status = document.getElementById("copy-state");
    try {
      await navigator.clipboard.writeText(email);
      if (status) status.textContent = "Email address copied.";
    } catch {
      if (status) status.textContent = "Copy isn’t available here. Use the email link instead.";
    }
  });
});
