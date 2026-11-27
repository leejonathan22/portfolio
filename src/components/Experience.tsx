import SectionHeading from "./SectionHeading";

const experiences = [
  {
    date: "Summer 2026",
    role: "Venture Capital Summer Analyst",
    company: "Lightbank · Chicago, IL",
    bullets: [
      "Delivered LP-facing investment recommendations on portfolio build-vs-buy opportunities across AI, healthcare, and consumer",
      "Built an implied valuation range via CCA, PTA, and DCF across 10 public comps that informed firm investment positioning",
      "Mapped competitive landscapes across 3+ portfolio companies to support investment decisions",
    ],
  },
  {
    date: "2024",
    role: "Biomedical Data Science Research Assistant",
    company: "Stormo & White Lab, WashU Medicine",
    bullets: [
      "Improved model performance on large-scale genomic datasets through feature engineering and tuning on regulatory DNA classification pipelines",
      "Distilled model outputs into recommendations for cross-functional lab and academic stakeholders",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-[640px] pb-12">
      <SectionHeading title="Experience" />
      <div className="flex flex-col gap-8">
        {experiences.map((exp) => (
          <div key={exp.role}>
            <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3">
              <span className="text-[15px] font-medium text-ink">{exp.role}</span>
              <span className="text-[13px] text-faint">{exp.date}</span>
            </div>
            <div className="mb-2 text-[13px] text-muted">{exp.company}</div>
            <ul className="flex flex-col gap-1.5">
              {exp.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="relative pl-3 text-[14px] leading-[1.7] text-muted before:absolute before:left-0 before:text-faint before:content-['-']"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
