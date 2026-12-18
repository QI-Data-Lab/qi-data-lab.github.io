# QI Data Lab

**Three research pillars toward Agentic QI: digital documents and vocabularies, interoperable infrastructure and digital trust, and AI for traceable quality workflows.**

[**Website**](https://qi-data-lab.github.io/) · [**All repositories**](https://github.com/orgs/QI-Data-Lab/repositories) · [**QI-Digital at BAM**](https://bam.de/en/topics/digital-materials-research/qi-digital) · [QI-Digital platform](https://www.qi-digital.de/)

## Who we are

QI Data Lab develops research software, data models and demonstrators for digital **quality infrastructure (QI)** in the context of the **Bundesanstalt für Materialforschung und -prüfung (BAM)** and Germany's **QI-Digital** initiative.

Quality infrastructure connects measurements, testing, standards, conformity assessment and accreditation. We explore how the information behind those activities can move beyond static documents to become **machine-readable, traceable, interoperable and verifiable**. Our long-term goal is **Agentic QI**: software agents able to work with quality evidence across systems while preserving validation, provenance, trust decisions and accountable human oversight.

## Start here: two featured projects

The project overviews explain the research and link to the schema, examples and demonstrators.

| Project | What it offers | Explore |
| --- | --- | --- |
| **DRMD** — Digital Reference Material Document | XML schema, Schematron rules and examples for reference material certificates and product information sheets. | [DRMD overview](https://qi-data-lab.github.io/#drmd) · [DRMD generator](https://qi-data-lab.github.io/drmd-generator/) · [Schema and rules](https://github.com/QI-Data-Lab/drmd-schema) |
| **VC4QI** — Verifiable Credentials for Quality Infrastructure | Research framework and demonstrator for examining issuer authority, credential status, trust chains and verification decisions. | [VC4QI overview](https://qi-data-lab.github.io/#vc4qi) · [Reference material demo](https://qi-data-lab.github.io/VC4QI/demo/rm/) · [Explainer films](https://qi-data-lab.github.io/#films) |

### Also explore

| Project | What it offers | Explore |
| --- | --- | --- |
| **Evidence Tracer** | Local-first workbench for exploring PDF collections, following references and locating reviewable source evidence. | [Repository](https://github.com/QI-Data-Lab/Evidence-Tracer) |

These are **research prototypes and outputs, not certified production services**. Check each repository for its maturity, documentation, limitations, license and contribution guidance.

## Our research: three pillars, one goal

| Pillar | Focus | Open work and reference points |
| --- | --- | --- |
| **1 · Digital documents & vocabularies** | Machine-readable certificates and reference-material documents, metrology vocabularies, units, semantics, validation and machine-actionable standards. | [DRMD](https://qi-data-lab.github.io/#drmd) · [Smart Standards](https://www.qi-digital.de/en/smart-standards) |
| **2 · Interoperable infrastructure and digital trust** | Asset Administration Shells (AAS), digital product and material passports (DPP), federated data spaces such as Quality-X, and verifiable credentials for exchanging and checking evidence. | [VC4QI](https://qi-data-lab.github.io/#vc4qi) · [Quality-X context](https://netzwerke.bam.de/Netzwerke/Content/EN/Standard-Articles/Networks/QI-Digital/quality-x.html) |
| **3 · AI for traceable quality workflows** | Document understanding, information extraction, evidence-grounded retrieval, source tracing, agent orchestration, schema checks and human review. | [Evidence Tracer](https://github.com/QI-Data-Lab/Evidence-Tracer) |

**Research goal — Agentic QI:** connect these pillars so software agents can discover, interpret, verify and exchange quality evidence across trusted systems. This is a research direction, **not a claim that an autonomous production service has been deployed**.

## Publications

See the [publications list](https://qi-data-lab.github.io/#publications) for journal articles, conference papers, lectures and posters. The website reads these entries from [`_data/publications.yml`](_data/publications.yml).

## Where this work matters

- **Reference material certificates.** DRMD structures the reported values and uncertainties. VC4QI demonstrates how a recipient can check issuer scope and assess a result against an acceptance rule.
- **Digital product passports.** Material properties, test results and conformity evidence can be linked to a product and assessed for the recipient’s use.

## Explore and contribute

- **Want to try something?** Start with the [DRMD generator](https://qi-data-lab.github.io/drmd-generator/), the [VC4QI reference material demo](https://qi-data-lab.github.io/VC4QI/demo/rm/) or explore the [DRMD examples](https://github.com/QI-Data-Lab/drmd-schema/tree/main/examples).
- **Want to inspect or contribute code?** Read the documentation, issues and contribution guidance in the [individual repositories](https://github.com/orgs/QI-Data-Lab/repositories).
- **Looking for institutional context?** See [QI-Digital at BAM](https://bam.de/en/topics/digital-materials-research/qi-digital) and the [QI-Digital platform](https://www.qi-digital.de/).

---

## About this website repository

This repository contains the source of [qi-data-lab.github.io](https://qi-data-lab.github.io/), the QI Data Lab's public landing page.

| To update | Edit |
| --- | --- |
| Publications and conference contributions | [`_data/publications.yml`](_data/publications.yml) |
| Homepage introduction | [`_includes/intro.html`](_includes/intro.html) |
| Research pillars | [`_includes/research.html`](_includes/research.html) |
| DRMD and VC4QI project cards | [`_includes/projects.html`](_includes/projects.html) |
| VC4QI explainer films (text, durations, links) | [`_includes/films.html`](_includes/films.html) |
| Film files: MP4, WebVTT captions and poster JPG | [`assets/video/`](assets/video/) (also used by the VC4QI landing page at `/VC4QI/`) |
| Application examples | [`_includes/applications.html`](_includes/applications.html) |
| About text, navigation, or footer | [`_includes/about.html`](_includes/about.html), [`_includes/header.html`](_includes/header.html), or [`_includes/footer.html`](_includes/footer.html) |
| Page layout, styles, mobile menu, or caption toggles | [`index.html`](index.html), [`assets/site.css`](assets/site.css), [`assets/navigation.js`](assets/navigation.js), or [`assets/site.js`](assets/site.js) (hero animation, Replay, caption toggles) |
| Typeface (Noto Sans, OFL 1.1) | [`assets/fonts/`](assets/fonts/) |
| Illustrations | [`assets/ill/`](assets/ill/) (see its README for provenance) |

### Replace a film

Copy the new `vc4qi_<rm|gs>_en.mp4` and `.vtt` into `assets/video/` under the same names. Make the poster from a frame that shows the verifier checking the chain, not the title card, for example `ffmpeg -ss 400 -i vc4qi_rm_en.mp4 -frames:v 1 -vf scale=1280:-1 -q:v 4 vc4qi_rm_en.jpg` (the current GS poster is taken at 353 s). Update the duration in `_includes/films.html`. Keep each file under GitHub's 100 MB limit, and keep the GS film's description framed as a research example with a fictional GS body, manufacturer and product.

### Add a publication

Copy an entry in `_data/publications.yml` and edit its title, authors, year, type, venue, URL and link text. The entries display in file order. For a lecture or poster, you can add `date` in quoted `YYYY-MM-DD` form and `detail` for the session or poster number. Use `anchor` only when a record needs a stable direct link.

### Publish the update

Open a pull request with your changes. After it is merged, GitHub Pages builds the site from the root of `main` with Jekyll. You can check the deployment under **Actions**.

### Design

The site shares its look with the VC4QI explainer films: ink (`#002832`), petrol (`#00556E`), cyan (`#00AFF0`) and red (`#D2001E`) on white and light grey, with green and amber as status colours. Text is set in Noto Sans. The colour tokens are defined at the top of `assets/site.css`. The hero chain animates once and shows its end state when the visitor prefers reduced motion. The QI Data Lab mark identifies the research site.

## Contributing and contact

- For a project-specific issue, use that project's GitHub issue tracker and contribution guidance.
- For a correction to this website, open an issue or propose a pull request in this repository.
- For institutional information and official statements, consult [BAM](https://bam.de/en/topics/digital-materials-research/qi-digital) and the [QI-Digital platform](https://www.qi-digital.de/).

This landing page introduces research work in BAM's QI-Digital context; it is **not a substitute for BAM's official institutional website**.
