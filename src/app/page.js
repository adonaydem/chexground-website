import * as React from "react";
import Footer from "../component/Footer";
import ProjectHeader from "../component/ProjectHeader";
import TextBlock from "../component/TextBlock";
import ProjectLinks from "../component/ProjectLink";
import CiteUs from "../component/Cite/Cite";

const PAPER_URL = "https://arxiv.org/abs/2608.30758";

const authors = [
  {
    name: "Adonay Demewez Gebremedhin",
    href: "https://adonaydem.github.io/",
    institutions: "1",
  },
  {
    name: "Wessam Shehieb",
    href: "https://scholar.google.com/citations?user=5oaOk_YAAAAJ&hl=en",
    institutions: "1",
  },
  {
    name: "Sara Alansari",
    href: "mailto:saraansari@live.com",
    institutions: "2",
  },
  {
    name: "Mohamad Alansari",
    href: "https://github.com/HamadYA",
    institutions: "3",
  },
  {
    name: "Muzammal Naseer",
    href: "mailto:muhammadmuzammal.naseer@ku.ac.ae",
    institutions: "3,4",
  },
  {
    name: "Sajid Javed",
    href: "mailto:sajid.javed@ku.ac.ae",
    institutions: "3",
  },
  {
    name: "Naoufel Werghi",
    href: "mailto:Naoufel.Werghi@ku.ac.ae",
    institutions: "3",
  },
];

function paperAsset(path) {
  const basePath =
    process.env.NODE_ENV === "production"
      ? process.env.NEXT_PUBLIC_BASE_PATH || ""
      : "";

  return `${basePath}/paper-assets/${path}`;
}

function PaperFigure({ src, alt, className = "" }) {
  const asset = paperAsset(src);

  return (
    <figure className={`paper-figure ${className}`.trim()}>
      <a aria-label={`Open full-resolution ${alt}`} href={asset}>
        <img alt={alt} className="paper-screenshot" loading="lazy" src={asset} />
      </a>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <main className="page-shell">
        <ProjectHeader
          title="CheXGround: Anatomical Region Tokens for Grounded Longitudinal Chest X-ray Interpretation"
          logoSrc={paperAsset("Figures/logo.jpeg")}
          authors={authors.map((author) => (
            <a href={author.href} key={author.name}>
              {author.name}<sup>{author.institutions}</sup>
            </a>
          ))}
          institutions={
            <>
              <span><sup>1</sup> Ajman University, UAE</span>
              <span><sup>2</sup> University of Birmingham, UK</span>
              <span><sup>3</sup> Khalifa University, UAE</span>
              <span><sup>4</sup> University of Western Australia, Australia</span>
            </>
          }
          publishedAt="✨ BMVC 2026 ✨"
        />
        <ProjectLinks
          links={[
            { iconId: "archive", label: "Paper", href: PAPER_URL },
            {
              iconId: "github",
              label: "Code",
              href: "https://github.com/adonaydem/chexground",
            },
            {
              iconId: "huggingface",
              label: "Model",
              href: "https://huggingface.co/adonaydem/CheXGround",
            },
          ]}
        />
        <TextBlock title="Abstract">
          Recent radiology multi-modal language models have made substantial progress
          in chest X-ray report generation, visual question answering, and temporal
          reasoning. While longitudinal chest X-ray interpretation compares sequential
          examinations to describe change, visual grounding aims to connect clinical
          language with localized image evidence. Although longitudinal modeling and
          visual grounding have each advanced radiology language models, how localized
          visual evidence can support longitudinal interpretation remains
          under-explored. We introduce CheXGround, a region-grounded longitudinal chest
          X-ray language model that represents paired studies through corresponding
          anatomical regions. CheXGround extracts anatomical regions from current and
          prior radiographs, encodes them as temporally enhanced Region-of-Interest
          (ROI) tokens, and combines them with global temporal image context during
          generation. To connect these region tokens with clinical text, we propose
          Temporal Region–Phrase Alignment, a pretraining objective that aligns temporal
          anatomical representations with localized report phrases. We evaluate
          CheXGround on single-study and longitudinal Visual Question Answering (VQA),
          longitudinal findings generation, temporal grounded VQA, and anatomical
          grounding. Across these tasks, CheXGround improves clinical language quality,
          temporal reasoning, and localization accuracy over recent baselines. Our
          results suggest that organizing longitudinal evidence at the anatomical level
          is a strong representation for grounded radiology language modeling.
        </TextBlock>
        <section aria-label="Paper figures" className="figure-gallery">
          <PaperFigure
            alt="Overview of the grounded radiology tasks studied in this work"
            className="paper-figure--single"
            src="task-overview.png"
          />
          <div className="figure-pair">
            <PaperFigure
              alt="Temporal anatomical ROI encoding and region-phrase alignment"
              src="method-region-phrase.png"
            />
            <PaperFigure
              alt="CheXGround architecture"
              src="method-architecture.png"
            />
          </div>
          <div className="figure-pair">
            <PaperFigure
              alt="Qualitative comparison of single-image and temporal grounding"
              src="qualitative-grounding.png"
            />
            <PaperFigure
              alt="Qualitative comparison on anatomy grounding"
              src="qualitative-anatomy.png"
            />
          </div>
        </section>
        <CiteUs
  entryType="inproceedings"
  citationKey="gebremedhin2026chexground"
  title="CheXGround: Anatomical Region Tokens for Grounded Longitudinal Chest X-ray Interpretation"
  authors={authors.map((author) => author.name)}
  booktitle="Proceedings of the British Machine Vision Conference (BMVC)"
  year="2026"
  publisher="BMVA"
  doi="10.5244/C.40.231"
  url="https://doi.org/10.5244/C.40.231"
/>
      </main>
      <Footer />
    </>
  );
}
