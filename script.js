(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
})();
