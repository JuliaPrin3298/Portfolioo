
const EMAIL = "julia.nogueira3298@gmail.com";

const roles = [
    "desenvolvedora full stack",
    "game designer",
    "criadora de personagens"
];

/* ----- Texto digitado ----- */
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;

function type() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!deleting && c === word.length) {
        deleting = true;
        return setTimeout(type, 1500);
    }
    if (deleting && c === 0) {
        deleting = false;
        r = (r + 1) % roles.length;
    }
    c += deleting ? -1 : 1;
    setTimeout(type, deleting ? 35 : 70);
}
type();

/* ----- Tema claro/escuro ----- */
const root = document.documentElement;
try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
} catch (e) { }

document.getElementById("theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { }
});

/* ----- Menu mobile ----- */
const menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

/* ----- Filtro de projetos ----- */
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(x => x.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    cards.forEach(card => {
        const show = f === "all" || card.dataset.cat === f;
        card.classList.toggle("hide", !show);
        if (show) { card.style.animation = "none"; card.offsetHeight; card.style.animation = ""; }
    });
}));

/* ----- Link ativo no menu conforme a rolagem ----- */
const links = document.querySelectorAll("#menu a");
const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));

/* ----- Ano no rodapé ----- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ----- Botões de e-mail ----- */
const subject = encodeURIComponent("Contato pelo portfólio");
const mail = document.getElementById("mail");
mail.href = "mailto:" + EMAIL + "?subject=" + subject;
mail.textContent = EMAIL;
document.getElementById("gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL) + "&su=" + subject;

const copyBtn = document.getElementById("copy");
copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(EMAIL);
    } catch (e) {
        const t = document.createElement("textarea");
        t.value = EMAIL; document.body.appendChild(t); t.select();
        document.execCommand("copy"); t.remove();
    }
    copyBtn.textContent = "E-mail copiado!";
    setTimeout(() => (copyBtn.textContent = "Copiar e-mail"), 2000);
});