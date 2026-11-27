import SectionHeading from "./SectionHeading";

const highlights = [
  "Shipped InternFlow, a full-stack recruiting CRM with an AI interview-prep assistant, end to end — demoed to 15+ students before building v2 on their feedback.",
  "Clustered ~1,000 fintech app reviews into a BERTopic + Claude-synthesized brief arguing BNPL's threat to cobrand cards is friction-driven, not feature-driven.",
  "Built an implied valuation range via CCA, PTA, and DCF across 10 public comps as a VC summer analyst, directly informing firm investment positioning.",
];

export default function Highlights() {
  return (
    <div className="max-w-[640px] pb-12">
      <SectionHeading title="Highlights" />
      <ul className="flex flex-col gap-3">
        {highlights.map((h) => (
          <li key={h} className="relative pl-3 text-[14px] leading-[1.7] text-muted before:absolute before:left-0 before:text-faint before:content-['-']">
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}
