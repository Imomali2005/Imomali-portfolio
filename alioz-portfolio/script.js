const roles = ["Frontend Developer", "Web Developer", "Python Developer", "Creative Coder"];
const roleTarget = document.getElementById("typedRole");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole(){
  const current = roles[roleIndex];
  roleTarget.textContent = current.slice(0, charIndex);
  if(!deleting && charIndex < current.length){ charIndex++; setTimeout(typeRole, 85); }
  else if(!deleting){ deleting = true; setTimeout(typeRole, 1250); }
  else if(charIndex > 0){ charIndex--; setTimeout(typeRole, 42); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 250); }
}
typeRole();

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.textContent = "☰";
}));

const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden-card", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => observer.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  // Replace this address with your real email before publishing.
  const destination = "your.email@example.com";
  const subject = encodeURIComponent("Portfolio orqali yangi xabar");
  const body = encodeURIComponent(`Ism: ${name}\nEmail: ${email}\n\nXabar:\n${message}`);
  document.getElementById("formNote").textContent = "Email dasturi ochilmoqda. Yuborishdan oldin manzilni tekshiring.";
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});
