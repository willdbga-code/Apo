/* ==========================================================================
   PROJETO APÓ — Motor de Navegação Horizontal, Parallax & Galeria Documental
   Ensaio Simulado: Sebastião Salgado × Don McCullin (Sony FF 35/50/85mm f/1.8)
   ========================================================================== */

const OBRAS_APO = [
  {
    id: "doc-01",
    numero: "01",
    titulo: "O Silêncio Antes do Corte",
    ano: "2026",
    linguagem: "Ateliê & Retrato",
    lente: "35mm f/1.8",
    camera: "Sony Full Frame · 35mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Taubaté (Taba-eté)",
    tecnica: "Fotografia documental de ambiente · Luz natural lateral",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Um feixe diagonal de luz matinal corta a poeira de madeira sobre a bancada marcada de goivas, matrizes entalhadas e bustos em armadura metálica no ateliê de Taubaté.",
    imagem: "assets/galeria/01_atelie_luz_35mm.jpg"
  },
  {
    id: "doc-02",
    numero: "02",
    titulo: "A Goiva na Madeira",
    ano: "2026",
    linguagem: "Xilogravura",
    lente: "50mm f/1.8",
    camera: "Sony Full Frame · 50mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Taubaté (Taba-eté)",
    tecnica: "Entalhe em matriz de madeira com goiva de aço",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Mãos manchadas de tinta conduzem a goiva contra o veio da madeira. Cada cavaco erguido abre o sulco que guarda memória de folhas, raízes e caminhos ancestrais.",
    imagem: "assets/galeria/02_goiva_matriz_50mm.jpg"
  },
  {
    id: "doc-03",
    numero: "03",
    titulo: "O Olhar do Xilógrafo",
    ano: "2026",
    linguagem: "Ateliê & Retrato",
    lente: "85mm f/1.8",
    camera: "Sony Full Frame · 85mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Taubaté (Taba-eté)",
    tecnica: "Retrato documental em claro-escuro · Teleobjetiva curta",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Em silêncio e concentração, Eduardo S. Faria examina os relevos de uma matriz recém-entalhada. A compressão da 85mm f/1.8 isola o gesto contra o fundo aveludado do ateliê.",
    imagem: "assets/galeria/03_retrato_xilografo_85mm.jpg"
  },
  {
    id: "doc-04",
    numero: "04",
    titulo: "Entintagem (Jenipapo & Breu)",
    ano: "2026",
    linguagem: "Xilogravura",
    lente: "50mm f/1.8",
    camera: "Sony Full Frame · 50mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Vale do Paraíba",
    tecnica: "Entintagem de relevo com rolo de borracha sobre matriz entalhada",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "A tinta negra e densa brilha sob a luz lateral enquanto o rolo percorre o relevo da madeira, revelando grafismos botânicos e a silhueta da igaçaba antes da prensa.",
    imagem: "assets/galeria/04_entintagem_rolo_50mm.jpg"
  },
  {
    id: "doc-05",
    numero: "05",
    titulo: "A Primeira Prova",
    ano: "2026",
    linguagem: "Xilogravura",
    lente: "50mm f/1.8",
    camera: "Sony Full Frame · 50mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Vale do Paraíba",
    tecnica: "Tiragem em xilogravura sobre papel algodão de borda rasgada",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "O instante exato em que o papel algodão se desprende da matriz entintada e a gravura — pés descalços entre folhas e raízes — nasce pela primeira vez na luz.",
    imagem: "assets/galeria/05_primeira_prova_50mm.jpg"
  },
  {
    id: "doc-06",
    numero: "06",
    titulo: "O Barro e a Armadura",
    ano: "2026",
    linguagem: "Escultura",
    lente: "35mm f/1.8",
    camera: "Sony Full Frame · 35mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Taubaté (Taba-eté)",
    tecnica: "Modelagem escultórica em argila e papel machê sobre armadura metálica",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Plano ambiental em 35mm que situa o escultor entre panos úmidos, vasilhas de barbotina e prateleiras de formas inacabadas — a matéria ganhando corpo vertical.",
    imagem: "assets/galeria/06_barro_armadura_35mm.jpg"
  },
  {
    id: "doc-07",
    numero: "07",
    titulo: "Pele, Terra e Sulco",
    ano: "2026",
    linguagem: "Escultura",
    lente: "85mm f/1.8",
    camera: "Sony Full Frame · 85mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Vale do Paraíba",
    tecnica: "Modelagem manual por acordelamento (roletes de argila)",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "A profundidade de campo mínima da 85mm f/1.8 aproxima pele e argila até que se confundam: a mão que alisa a borda da igaçaba carrega a poeira do barro e da tinta.",
    imagem: "assets/galeria/07_pele_terra_85mm.jpg"
  },
  {
    id: "doc-08",
    numero: "08",
    titulo: "Camada e Registro",
    ano: "2026",
    linguagem: "Serigrafia",
    lente: "50mm f/1.8",
    camera: "Sony Full Frame · 50mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Litoral & Serra",
    tecnica: "Impressão serigráfica manual com rodo de madeira sobre papel algodão",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "O peso do corpo atravessa o rodo de madeira e transfere a tinta pela trama tensa da tela — diálogo contemporâneo com a lógica de camadas e engobes da cerâmica Tupi.",
    imagem: "assets/galeria/08_serigrafia_rodo_50mm.jpg"
  },
  {
    id: "doc-09",
    numero: "09",
    titulo: "Secagem no Ateliê",
    ano: "2026",
    linguagem: "Ateliê & Retrato",
    lente: "35mm f/1.8",
    camera: "Sony Full Frame · 35mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Taubaté (Taba-eté)",
    tecnica: "Registro ambiental em contraluz · Varal de provas",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Provas frescas de xilogravuras e serigrafias — vasos, folhas e raízes — secam suspensas em contraluz diante da janela alta, enquanto a silhueta do artista permanece ao fundo.",
    imagem: "assets/galeria/09_secagem_atelie_35mm.jpg"
  },
  {
    id: "doc-10",
    numero: "10",
    titulo: "Memória do Vale",
    ano: "2026",
    linguagem: "Ateliê & Retrato",
    lente: "85mm f/1.8",
    camera: "Sony Full Frame · 85mm f/1.8 · P&B Prata-Gelatina",
    territorio: "Vale do Paraíba",
    tecnica: "Retrato documental final · Luz lateral de fim de tarde",
    artista: "Eduardo S. Faria",
    curadoria: "Josué",
    fotografia: "William Del Barrio (Estudo Documental)",
    nota: "Após o trabalho, antebraços marcados de barro e tinta repousam sobre a bancada ao lado da matriz de madeira e de uma pequena escultura. Dignidade silenciosa diante da luz.",
    imagem: "assets/galeria/10_memoria_vale_85mm.jpg"
  }
];

// ==========================================================================
// DOM INIT & INTERACTIONS
// ==========================================================================
const container = document.getElementById("container");
const progressBar = document.getElementById("progressBar");
const menuCover = document.getElementById("menuCover");
const menuSecond = document.getElementById("menuSecondLevel");
const searchDrawer = document.getElementById("jsSearchWindow");
const btnOpenMenu = document.getElementById("jsOpenMenu");
const btnCloseMenu = document.getElementById("jsCloseMenu");
const btnOpenSearch = document.getElementById("jsOpenSearch");
const btnCloseSearch = document.getElementById("jsCloseSearch");

let currentModalIndex = 0;

// 1. Horizontal scroll via mouse wheel on desktop (>= 960px)
container.addEventListener("wheel", (ev) => {
  if (window.innerWidth >= 960) {
    if (ev.target.closest(".menuThirdLevel") || ev.target.closest(".modalBox")) return;
    ev.preventDefault();
    container.scrollLeft += (ev.deltaY + ev.deltaX) * 1.15;
  }
}, { passive: false });

// 2. Arrow-key horizontal navigation (and lightbox navigation when open)
document.addEventListener("keydown", (ev) => {
  const modalOpen = document.getElementById("artworkModal").classList.contains("open");
  if (ev.key === "Escape") {
    closeAllDrawers();
    closeModal();
    return;
  }
  if (modalOpen) {
    if (ev.code === "ArrowRight") stepModal(1);
    if (ev.code === "ArrowLeft") stepModal(-1);
    return;
  }
  if (window.innerWidth < 960) return;
  if (ev.code === "ArrowRight") {
    container.scrollBy({ left: 520, behavior: "smooth" });
  } else if (ev.code === "ArrowLeft") {
    container.scrollBy({ left: -520, behavior: "smooth" });
  }
});

// 3. Scroll progress bar, parallax & visionFrame focus triggers (Desktop + Mobile!)
let scrollTicking = false;

function handleExhibitionScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    scrollTicking = false;
    const isDesktop = window.innerWidth >= 960;

    const s1 = document.getElementById("strip1");
    const s2 = document.getElementById("strip2");
    const s3 = document.getElementById("strip3");

    if (isDesktop) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const pct = maxScroll > 0 ? (container.scrollLeft / maxScroll) * 100 : 0;
      progressBar.style.width = pct + "%";

      if (s1 && s2 && s3) {
        const x = container.scrollLeft;
        s1.style.transform = `translate3d(${-x * 0.045}px, 0, 0)`;
        s2.style.transform = `translate3d(${x * 0.028 - 40}px, 0, 0)`;
        s3.style.transform = `translate3d(${-x * 0.038}px, 0, 0)`;
      }

      const winW = window.innerWidth;
      document.querySelectorAll(".visionFrame").forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        const centerPct = ((rect.left + rect.width / 2) / winW) * 100;
        if (centerPct >= 14 && centerPct <= 86) {
          frame.classList.add("focuseIn");
        } else {
          frame.classList.remove("focuseIn");
        }
      });

      document.querySelectorAll(".revealOnScroll").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.left < winW * 0.92) el.classList.add("inView");
      });
    } else {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const pct = docH > 0 ? (y / docH) * 100 : 0;
      progressBar.style.width = pct + "%";

      // Mobile opposite-direction horizontal parallax on the 3 gallery strips driven by vertical scroll
      const gal = document.getElementById("salaGaleria");
      if (gal && s1 && s2 && s3) {
        const rect = gal.getBoundingClientRect();
        const progress = window.innerHeight - rect.top;
        const shift = Math.max(-120, Math.min(340, progress * 0.22));
        s1.style.transform = `translate3d(${-shift * 0.55}px, 0, 0)`;
        s2.style.transform = `translate3d(${shift * 0.42 - 140}px, 0, 0)`;
        s3.style.transform = `translate3d(${-shift * 0.48 + 20}px, 0, 0)`;
      }

      // Mobile vertical focus trigger for visionFrame boundBoxes (mirrors desktop focuseIn!)
      const winH = window.innerHeight;
      document.querySelectorAll(".visionFrame").forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        const centerPct = ((rect.top + rect.height / 2) / winH) * 100;
        if (centerPct >= 14 && centerPct <= 86) {
          frame.classList.add("focuseIn");
        } else {
          frame.classList.remove("focuseIn");
        }
      });

      // Smooth section/card reveal on mobile scroll
      document.querySelectorAll(".revealOnScroll").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < winH * 0.9) el.classList.add("inView");
      });
    }
  });
}

container.addEventListener("scroll", handleExhibitionScroll);
window.addEventListener("scroll", handleExhibitionScroll);
window.addEventListener("resize", handleExhibitionScroll);

// 4. Menu & Search Drawers
function openCover() {
  menuCover.classList.add("opened");
  container.classList.add("blurred");
}
function closeCover() {
  menuCover.classList.remove("opened");
  container.classList.remove("blurred");
}
function closeMenu() {
  menuSecond.classList.remove("opened");
  btnCloseMenu.classList.remove("visible");
  btnOpenMenu.classList.add("visible");
}
function closeSearch() {
  searchDrawer.classList.remove("opened");
  btnCloseSearch.classList.remove("visible");
  btnOpenSearch.classList.add("visible");
}
function closeAllDrawers() {
  closeMenu();
  closeSearch();
  closeCover();
}
function openMenu() {
  closeSearch();
  openCover();
  menuSecond.classList.add("opened");
  btnOpenMenu.classList.remove("visible");
  btnCloseMenu.classList.add("visible");
}
function openSearch() {
  closeMenu();
  openCover();
  searchDrawer.classList.add("opened");
  btnOpenSearch.classList.remove("visible");
  btnCloseSearch.classList.add("visible");
}

function jumpTo(sectionId) {
  closeAllDrawers();
  const el = document.getElementById(sectionId);
  if (!el) return;
  if (window.innerWidth >= 960) {
    container.scrollTo({ left: el.offsetLeft, behavior: "smooth" });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

// 5. Populate Gallery Wall (all 10 documentary photos across 3 parallax strips)
let activeLang = "Todas";
let activeLens = "Todas";

function renderGalleryWall() {
  const s1 = document.getElementById("strip1");
  const s2 = document.getElementById("strip2");
  const s3 = document.getElementById("strip3");
  if (!s1) return;
  const rows = [
    [OBRAS_APO[0], OBRAS_APO[1], OBRAS_APO[2], OBRAS_APO[3]],
    [OBRAS_APO[4], OBRAS_APO[5], OBRAS_APO[6], OBRAS_APO[7]],
    [OBRAS_APO[8], OBRAS_APO[9], OBRAS_APO[1], OBRAS_APO[6]]
  ];
  [s1, s2, s3].forEach((strip, idx) => {
    strip.innerHTML = rows[idx].map((o) => `
      <div class="artTile" onclick="openArtworkModal('${o.id}')" title="Abrir prancha ${o.numero} — ${o.titulo}">
        <img src="${o.imagem}" alt="${o.titulo} — ${o.artista}" loading="lazy" />
        <span class="lensBadge">${o.lente}</span>
        <div class="tileCaption">
          <strong>${o.numero} · ${o.titulo}</strong>
          ${o.linguagem}
        </div>
      </div>
    `).join("");
  });
}

function renderFilterResults() {
  const box = document.getElementById("filterResults");
  const countEl = document.getElementById("filterCount");
  const filtered = OBRAS_APO.filter((o) => {
    const okL = activeLang === "Todas" || o.linguagem === activeLang;
    const okLens = activeLens === "Todas" || o.lente === activeLens;
    return okL && okLens;
  });
  countEl.textContent = `${filtered.length} fotografia${filtered.length === 1 ? "" : "s"} no recorte documental`;
  box.innerHTML = filtered.map((o) => `
    <div class="resultCard" onclick="openArtworkModal('${o.id}')">
      <div class="thumb"><img src="${o.imagem}" alt="${o.titulo}" loading="lazy" /></div>
      <h4>${o.numero} · ${o.titulo}</h4>
      <small>${o.linguagem} · ${o.lente}</small>
    </div>
  `).join("");
}

function setLangFilter(val, btn) {
  activeLang = val;
  document.querySelectorAll("[data-lang-chip]").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderFilterResults();
}

function setLensFilter(val, btn) {
  activeLens = val;
  document.querySelectorAll("[data-lens-chip]").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderFilterResults();
}

// 6. Artwork Lightbox Modal with Prev/Next navigation & official negative watermark
function openArtworkModal(id) {
  const idx = OBRAS_APO.findIndex((o) => o.id === id);
  if (idx === -1) return;
  currentModalIndex = idx;
  renderModalContent();
  document.getElementById("artworkModal").classList.add("open");
}

function stepModal(delta) {
  currentModalIndex = (currentModalIndex + delta + OBRAS_APO.length) % OBRAS_APO.length;
  renderModalContent();
}

function renderModalContent() {
  const obra = OBRAS_APO[currentModalIndex];
  document.getElementById("modalVisual").innerHTML = `
    <img src="${obra.imagem}" alt="${obra.titulo}" class="modalPhoto" />
    <img src="assets/apo_10_wordmark_negativo.svg" alt="apó" class="modalWatermark" />
  `;
  document.getElementById("modalKicker").textContent = `PRANCHA ${obra.numero} / 10 · ${obra.linguagem} · ${obra.lente}`;
  document.getElementById("modalTitle").textContent = `${obra.titulo}, ${obra.ano}`;
  document.getElementById("modalNote").textContent = obra.nota;
  document.getElementById("modalMeta").innerHTML = `
    <strong>Artista:</strong> ${obra.artista}<br/>
    <strong>Óptica:</strong> ${obra.camera}<br/>
    <strong>Processo:</strong> ${obra.tecnica}<br/>
    <strong>Curadoria:</strong> ${obra.curadoria} · <strong>Fotografia:</strong> ${obra.fotografia}
  `;
}

function closeModal() {
  document.getElementById("artworkModal").classList.remove("open");
}

// 7. Staggered word reveal on Hero Title
function animateHeroWords() {
  const h1 = document.getElementById("heroTitle");
  if (!h1) return;
  const words = h1.textContent.trim().split(/\s+/);
  h1.innerHTML = words.map((w, i) => `<span class="word" style="animation-delay:${i * 0.09}s">${w}</span>`).join(" ");
}

window.addEventListener("DOMContentLoaded", () => {
  animateHeroWords();
  renderGalleryWall();
  renderFilterResults();
  handleExhibitionScroll();
});
