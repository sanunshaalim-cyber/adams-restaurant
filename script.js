// Adam's Juice Bar & Restaurant - small interactive features (vanilla JS)

// 1. Mobile navigation toggle
const toggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
if (toggle && navList) {
  toggle.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// 2. Menu category filter
const tabs = document.querySelectorAll(".tab");
const cats = document.querySelectorAll(".menu-cat");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const f = tab.dataset.filter;
    cats.forEach((c) => {
      c.style.display = f === "all" || c.dataset.cat === f ? "" : "none";
    });
  });
});

// 3. Enquiry form: validate, then open the email app with the message filled in
const form = document.getElementById("enquiryForm");
if (form) {
  const CATERING_EMAIL = "catering@adams-restaurant.example"; // sample address
  const GENERAL_EMAIL = "hello@adams-restaurant.example"; // sample address

  const check = (id, test) => {
    const el = document.getElementById(id);
    const ok = test(el.value.trim());
    el.parentElement.classList.toggle("invalid", !ok);
    return ok;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const okName = check("name", (v) => v.length > 1);
    const okEmail = check("email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    const okMsg = check("message", (v) => v.length > 4);
    if (!(okName && okEmail && okMsg)) return;

    const type = document.getElementById("type").value;
    const to = type === "Catering" ? CATERING_EMAIL : GENERAL_EMAIL;
    const subject = encodeURIComponent(type + " enquiry from " + form.name.value.trim());
    const body = encodeURIComponent(
      "Name: " + form.name.value.trim() +
      "\nEmail: " + form.email.value.trim() +
      "\nType: " + type +
      "\n\n" + form.message.value.trim()
    );
    document.getElementById("formMsg").style.display = "block";
    window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
  });
}
