(() => {
  // Year in footer
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Smooth scroll for internal links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = (a.getAttribute("href") || "").trim();
      if (!href || href === "#") return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", `#${id}`);
      }
    });
  });

  // RSVP faux-submit
  const form = document.getElementById("rsvpForm");
  const note = document.getElementById("rsvpNote");
  const toast = document.getElementById("toast");

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = /** @type {HTMLInputElement|null} */ (document.getElementById("name"));
      const email = /** @type {HTMLInputElement|null} */ (document.getElementById("email"));
      const who = name && name.value.trim() ? name.value.trim() : "Friend";

      // lightweight validation
      const emailOk = email && /.+@.+\..+/.test(email.value);
      if (!emailOk) {
        if (note) note.textContent = "Please enter a valid email so we can confirm details.";
        (email || {}).focus?.();
        return;
      }

      if (note) note.textContent = "Thanks! We can’t wait to see you!";
      showToast(`Thanks, ${who}! Your RSVP is noted.`);
      form.reset();
    });
  }
})();

