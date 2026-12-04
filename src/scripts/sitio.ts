/* ============================================================
   COMPORTAMIENTO COMPARTIDO (≈2 KB). Todo es mejora progresiva:
   sin JS el sitio se lee completo, con idioma por URL y menú
   abierto.
   ============================================================ */
const raiz = document.documentElement;
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T & Element>(s)) as T[];

/* ---------- Aviso accesible (role=status) ---------- */
const caja = document.querySelector<HTMLElement>("[data-aviso]");
let reloj: number | undefined;
export function avisar(m: string) {
  if (!caja) return;
  caja.textContent = m; caja.hidden = false;
  clearTimeout(reloj); reloj = window.setTimeout(() => (caja.hidden = true), 4500);
}

/* ---------- Modo claro / oscuro / contraste ---------- */
const marcarModo = (m: string) => $$("[data-modo]:is(button)").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modo === m)));
marcarModo(raiz.dataset.modo ?? "claro");
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>("button[data-modo]");
  if (!b) return;
  const m = b.dataset.modo!;
  raiz.dataset.modo = m;
  try { localStorage.setItem("dc.modo", m); } catch {}
  marcarModo(m);
  avisar(b.title);
});
// Si la persona no eligió, seguir los cambios del sistema
const sistema = matchMedia("(prefers-color-scheme: dark)");
sistema.addEventListener("change", (e) => {
  try { if (localStorage.getItem("dc.modo")) return; } catch {}
  raiz.dataset.modo = e.matches ? "oscuro" : "claro"; marcarModo(raiz.dataset.modo);
});

/* ---------- Menú móvil ---------- */
const cab = document.querySelector<HTMLElement>("[data-cabecera]");
const btnMenu = document.querySelector<HTMLButtonElement>("[data-menu]");
const cerrarMenu = (foco = false) => {
  cab?.classList.remove("abierta"); btnMenu?.setAttribute("aria-expanded", "false");
  if (foco) btnMenu?.focus();
};
btnMenu?.addEventListener("click", () => {
  const abierto = btnMenu.getAttribute("aria-expanded") === "true";
  btnMenu.setAttribute("aria-expanded", String(!abierto));
  cab?.classList.toggle("abierta", !abierto);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cab?.classList.contains("abierta")) cerrarMenu(true); });
$$(".cabecera__nav a, .cabecera__cta").forEach((a) => a.addEventListener("click", () => cerrarMenu()));

// Borde de la cabecera fija al hacer scroll
if (cab?.classList.contains("cabecera--fija")) {
  const s = document.createElement("div"); s.style.cssText = "position:absolute;top:0;height:1px;width:1px";
  document.body.prepend(s);
  new IntersectionObserver(([x]) => cab.classList.toggle("con-scroll", !x.isIntersecting)).observe(s);
}

/* ---------- Diálogos ---------- */
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLElement>("[data-abrir-dialogo]");
  if (b) document.querySelector<HTMLDialogElement>("#" + b.dataset.abrirDialogo)?.showModal();
});

/* ---------- Acciones de demostración ---------- */
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLElement>("[data-demo]");
  if (b) { e.preventDefault(); avisar(b.dataset.demo!); }
});

/* ---------- Verificador de contraste (?verificar=1) ---------- */
if (/[?&]verificar=1/.test(location.search)) import("./verificar-contraste");
