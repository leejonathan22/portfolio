import Image from "next/image";
import SectionHeading from "./SectionHeading";
import CaseStudyToggle from "./CaseStudyToggle";
import { InternFlowDiagram, StockAnomalyDiagram, NbaDiagram } from "./ProjectDiagrams";

type Project = {
  title: string;
  description: string;
  tags: string[];
  linkHref: string;
  linkLabel: string;
  caseStudy?: React.ReactNode;
  inProgress?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
  diagram?: React.ReactNode;
};

const sentimentTable = [
  ["Card payments, refunds & merchant friction", "251", "3.8", "Klarna 31% · Affirm 20% · Chase 19%"],
  ["App update & login failures", "96", "1.8", "Chase 45% · Affirm 24% · Klarna 14%"],
  ["Account closures, dispute denials & credit damage", "76", "1.8", "Affirm 36% · Klarna 25% · Cash App 16%"],
  ["App quality — mixed satisfaction", "69", "4.1", "Mixed"],
  ["Chime product experience (SpotMe, early deposit)", "62", "4.4", "Chime 100%"],
  ["BNPL pay-over-time value proposition", "59", "4.5", "Klarna 29% · Affirm 22% · Chime 20%"],
  ["Banking fundamentals (fees, deposits, service)", "54", "3.8", "Chase 44% · Chime 31%"],
  ["Cash App — fraud, unauthorized charges", "47", "3.6", "Cash App 87%"],
  ["Affirm — loan terms & interest friction", "42", "3.1", "Affirm 90% · Klarna 7%"],
];

const projects: Project[] = [
  {
    title: "InternFlow",
    description:
      "Full-stack internship CRM, built to close a gap in student recruiting tools. Shipped v1, ran user research, then added an AI cover letter and mock interview module in v2.",
    tags: ["Next.js", "Supabase", "Vercel", "AI"],
    linkHref: "https://internflow-eta.vercel.app",
    linkLabel: "Live site",
    diagram: <InternFlowDiagram />,
    caseStudy: (
      <>
        <p>
          Most students track recruiting in a copied Google Sheet. v1 was a clean application and contact
          tracker — demoed to 15+ students, who wanted more than organization; they wanted prep.
        </p>
        <p>
          v2 added a Claude-powered assistant for coffee-chat and interview prep, so the workflow runs from
          application to offer inside one product rather than across a spreadsheet and a separate AI tool.
        </p>
      </>
    ),
  },
  {
    title: "Stock Anomaly Detector",
    description:
      "Flags unusual trading days across two years of OHLCV data using Isolation Forest, with Claude and live web search surfacing the story behind each anomaly.",
    tags: ["Python", "scikit-learn", "FastAPI", "Streamlit", "Claude API"],
    linkHref: "https://github.com/leejonathan22/stock-anomaly-detector",
    linkLabel: "GitHub",
    diagram: <StockAnomalyDiagram />,
  },
  {
    title: "Fintech Sentiment Engine",
    description:
      "~1,000 Google Play reviews across Chime, Cash App, Affirm, Klarna, and Chase, clustered with BERTopic and synthesized into a PM-ready brief via the Claude API.",
    tags: ["NLP", "BERTopic", "Python", "Streamlit", "Claude API"],
    linkHref: "https://github.com/leejonathan22/fintech-sentiment-engine",
    linkLabel: "GitHub",
    image: {
      src: "/projects/fintech-sentiment.png",
      width: 1600,
      height: 771,
      alt: "BERTopic cluster overview table, colored by rating",
    },
    caseStudy: (
      <>
        <p>
          The question: is BNPL/neobank growth a transactional threat to cobrand cards, or a structural one?
          Scraped ~1,000 Google Play reviews across five apps, embedded and clustered with BERTopic — nine
          topics after excluding generic-positive noise (~9% of reviews).
        </p>
        <div className="my-4 overflow-x-auto border-t border-b border-border">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                {["Theme", "Docs", "Avg ★", "Dominant app"].map((h) => (
                  <th
                    key={h}
                    className="border-b border-border px-3 py-2 text-left font-medium whitespace-nowrap text-faint"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sentimentTable.map((row) => (
                <tr key={row[0]}>
                  <td className="border-b border-border px-3 py-2 text-ink">{row[0]}</td>
                  <td className="border-b border-border px-3 py-2 whitespace-nowrap text-muted">{row[1]}</td>
                  <td className="border-b border-border px-3 py-2 font-medium whitespace-nowrap text-ink">
                    {row[2]}
                  </td>
                  <td className="border-b border-border px-3 py-2 whitespace-nowrap text-muted">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Chase&apos;s worst cluster is login/app failures (1.8★); BNPL&apos;s best is its pay-over-time
          mechanic (4.5★), alongside real downside in BNPL trust — account closures and credit damage, also
          1.8★. The substitution risk reads as friction-driven, not feature-driven. The Claude API step
          synthesized the clusters into one point of view rather than summarizing each in isolation.
        </p>
      </>
    ),
  },
  {
    title: "Uber & Lyft Price Analysis",
    description:
      "Exploratory analysis of rideshare pricing — surge patterns, demand signals, and price differentials across routes and conditions.",
    tags: ["Python", "Jupyter", "EDA"],
    linkHref: "https://github.com/leejonathan22/Uber-Lyft-Price-Analysis",
    linkLabel: "GitHub",
    image: {
      src: "/projects/uber-lyft.png",
      width: 1600,
      height: 885,
      alt: "Uber and Lyft price distribution histograms",
    },
  },
  {
    title: "Heart Disease Classifier",
    description:
      "Classification model predicting heart disease risk from clinical features, covering model selection, feature importance, and evaluation.",
    tags: ["Python", "scikit-learn", "Classification"],
    linkHref: "https://github.com/leejonathan22/HeartDiseaseClass",
    linkLabel: "GitHub",
    image: {
      src: "/projects/heart-disease.png",
      width: 959,
      height: 880,
      alt: "Heart disease feature correlation matrix",
    },
  },
  {
    title: "NBA Betting Market Model",
    description:
      "Dagster pipeline cleaning NBA box scores and moneyline odds into a SQLite feature store, then a logistic regression model forecasting home win probability against the market and a backtest sizing bets where the model's edge over the market exceeds a threshold.",
    tags: ["Python", "Dagster", "scikit-learn", "SQLite"],
    linkHref: "https://github.com/leejonathan22/nba-project",
    linkLabel: "GitHub",
    inProgress: true,
    diagram: <NbaDiagram />,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-[640px] pb-12">
      <SectionHeading title="Selected projects" />
      <div className="flex flex-col gap-10">
        {projects.map((project) => (
          <div key={project.title}>
            <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3">
              <a
                href={project.linkHref}
                target="_blank"
                rel="noreferrer"
                className="text-[15px] font-medium text-ink hover:underline"
              >
                {project.title}
              </a>
              {project.inProgress && <span className="text-[12px] text-faint">In progress</span>}
            </div>
            <p className="mb-2 text-[14px] leading-[1.7] text-muted">{project.description}</p>
            <p className="mb-3 text-[12px] text-faint">{project.tags.join(" · ")}</p>
            {project.image && (
              <a href={project.linkHref} target="_blank" rel="noreferrer" className="mb-3 block">
                <Image
                  src={project.image.src}
                  width={project.image.width}
                  height={project.image.height}
                  alt={project.image.alt}
                  className="w-full rounded-md border border-border"
                />
              </a>
            )}
            {project.diagram && (
              <div className="mb-3 rounded-md border border-border bg-white/[0.02] px-4 py-3">{project.diagram}</div>
            )}
            {project.caseStudy && (
              <div className="text-[14px] leading-[1.7] text-muted [&_p]:mb-3 [&_p:last-child]:mb-0">
                <CaseStudyToggle>{project.caseStudy}</CaseStudyToggle>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
