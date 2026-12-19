(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Dark mode: remember choice, else follow the system ---- */
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---- Stars for night mode ---- */
  const starBox = document.getElementById("stars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 75 + "%";
    s.style.animationDelay = (Math.random() * 3) + "s";
    s.style.transform = "scale(" + (0.6 + Math.random()) + ")";
    starBox.appendChild(s);
  }

  /* ---- Sun/moon drifts with the mouse ---- */
  const orb = document.getElementById("orb");
  const hero = document.getElementById("home");
  if (!reduceMotion) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -40;
      const y = (e.clientY / window.innerHeight - 0.5) * -40;
      orb.style.transform = "translate(" + x + "px," + y + "px)";
    });
  }

  /* ---- Split headline into words so each one can bounce on hover ---- */
  const h1 = document.getElementById("headline");
  h1.innerHTML = h1.textContent.split(" ").map(w => "<span>" + w + "</span>").join(" ");

  /* ---- Highlight the nav link of the section in view ---- */
  const links = document.querySelectorAll("nav a");
  const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => s && io.observe(s));

  /* ---- Profile picture: click to choose your own photo (this session only) ---- */
  const avatar = document.getElementById("avatar");
  const picker = document.createElement("input");
  picker.type = "file"; picker.accept = "image/*";
  picker.addEventListener("change", () => {
    const file = picker.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { avatar.innerHTML = '<img alt="" src="' + reader.result + '">'; };
    reader.readAsDataURL(file);
  });
  const openPicker = (e) => { e.preventDefault(); picker.click(); };
  avatar.addEventListener("click", openPicker);
  avatar.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openPicker(e); });

  /* ---- Contact form: opens the visitor’s email app with the message filled in ---- */
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = f.get("message") + "\n\n— " + f.get("name") + " (" + f.get("email") + ")";
    window.location.href = "mailto:hello@example.com?subject=" +
      encodeURIComponent("Hello from " + f.get("name")) + "&body=" + encodeURIComponent(body);
    document.getElementById("form-status").textContent = "Opening your email app…";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();

