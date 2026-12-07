// In-page reader for a PDF, built on Mozilla PDF.js (self-hosted, Apache 2.0).
// Each page is drawn into a canvas when it comes near the screen.
import * as pdfjs from "./vendor/pdfjs/pdf.min.mjs";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;

const root = document.querySelector("[data-pdf]");
if (root) {
  const status = root.querySelector(".reader-status");
  const pages = root.querySelector(".reader-pages");
  const label = root.dataset.pageLabel || "Page";
  const max = Number(root.dataset.maxPages) || Infinity;
  const more = root.querySelector(".reader-more");
  root.classList.add("is-js");
  try {
    const doc = await pdfjs.getDocument({ url: root.dataset.pdf }).promise;
    const first = await doc.getPage(1);
    const ratio = first.getViewport({ scale: 1 }).height / first.getViewport({ scale: 1 }).width;
    const slots = [];
    const shown = Math.min(doc.numPages, max);
    for (let n = 1; n <= shown; n++) {
      const slot = document.createElement("div");
      slot.className = "reader-page";
      slot.style.aspectRatio = `1 / ${ratio}`;
      slot.setAttribute("role", "img");
      slot.setAttribute("aria-label", `${label} ${n} / ${doc.numPages}`);
      if (n === shown && shown < doc.numPages) slot.classList.add("is-last-preview");
      slot.dataset.page = String(n);
      pages.appendChild(slot);
      slots.push(slot);
    }
    status.hidden = true;
    if (more && shown < doc.numPages) {
      for (const el of more.querySelectorAll("*")) {
        if (el.children.length === 0 && el.textContent.includes("__")) {
          el.textContent = el.textContent.replace("__N__", String(shown)).replace("__TOTAL__", String(doc.numPages));
        }
      }
      more.hidden = false;
    }

    const draw = async (slot) => {
      if (slot.dataset.drawn) return;
      slot.dataset.drawn = "1";
      const page = await doc.getPage(Number(slot.dataset.page));
      const width = slot.clientWidth;
      const base = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (width / base.width) * dpr });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      slot.appendChild(canvas);
      await page.render({ canvas, viewport }).promise;
    };

    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { draw(e.target); seen.unobserve(e.target); }
    }, { rootMargin: "800px 0px" });
    slots.forEach((s) => seen.observe(s));
  } catch (err) {
    status.textContent = root.dataset.errorText || "The reader could not open the report. Download it instead.";
    console.error(err);
  }
}
