# nemalia.ai

The Nemalia website. Static HTML and CSS, no build step, no cookies. Two small scripts: the
report reader (`assets/reader.mjs`, on Mozilla PDF.js, self-hosted under the
Apache License 2.0 in `assets/vendor/pdfjs/`) and a cookieless audience count
(`assets/count.js`, GoatCounter, hosted in the EU). Fonts (Archivo, Instrument
Sans) are self-hosted under the SIL Open Font License.

© Proxima Nexus. The Nemalia name, sign and texts are not licensed for reuse.

## Pages

English is the text; each French page is a rendering of it (architecture note §6.2).

| English | French |
| --- | --- |
| `/` | `/fr/` |
| `/product/` | `/fr/produit/` |
| `/how-it-works/` | `/fr/fonctionnement/` |
| `/sovereignty/` | `/fr/souverainete/` |
| `/manifesto/` | `/fr/manifeste/` |
| `/about/` | `/fr/a-propos/` |
| `/progress/` | `/fr/avancement/` |
| `/reports/model-selection/` | `/fr/rapports/choix-du-modele/` |
| `/legal.html`, `/privacy.html` | `/fr/mentions-legales.html`, `/fr/confidentialite.html` |

Nemalia is in private pilot: no page offers a price, a sign-up or a payment.
Every line says only what version 1 does; what is planned is marked as planned.

Preview: `python3 -m http.server 8000`.
