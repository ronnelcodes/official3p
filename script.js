const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#site-nav");
menuButton?.addEventListener("click", () => { const isOpen = navigation.classList.toggle("open"); menuButton.setAttribute("aria-expanded", String(isOpen)); });
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { navigation.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); }));
document.querySelectorAll(".quick-exit").forEach((button) => { button.addEventListener("click", () => window.location.replace("https://www.google.com")); });
const interestSelect = document.querySelector("#interest-select");
document.querySelectorAll("[data-interest]").forEach((button) => { button.addEventListener("click", () => { interestSelect.value = button.dataset.interest; document.querySelector("#connect").scrollIntoView({ behavior: "smooth" }); window.setTimeout(() => document.querySelector('#interest-form input[name="name"]')?.focus(), 500); }); });
const form = document.querySelector("#interest-form");
const success = document.querySelector("#form-success");
const error = document.querySelector("#form-error");
const sendAnother = document.querySelector("#send-another");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  error.classList.add("hidden");
  const submitButton = form.querySelector('button[type="submit"]');
  const body = new URLSearchParams();
  for (const [name, value] of new FormData(form).entries()) {
    body.append(name, typeof value === "string" ? value : value.name);
  }
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  form.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "Accept": "text/html,application/xhtml+xml"
      },
      body: body.toString()
    });
    if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
    form.reset();
    form.classList.add("hidden");
    success.classList.remove("hidden");
    success.focus?.();
  } catch {
    error.classList.remove("hidden");
  } finally {
    form.removeAttribute("aria-busy");
    submitButton.disabled = false;
    submitButton.textContent = "Join the interest list";
  }
});
sendAnother?.addEventListener("click", () => { success.classList.add("hidden"); form.classList.remove("hidden"); });
