export default function Hero() {
  return (
    <div className="pt-12 pb-12 sm:pt-16" id="home">
      <h1 className="mb-6 text-[15px] font-semibold text-white">Jonathan Lee</h1>
      <div className="flex max-w-[600px] flex-col gap-4 text-[15px] leading-[1.75] text-muted">
        <p>
          I&apos;m a Data Science student at WashU (graduating Dec 2027), working at the intersection of{" "}
          <strong className="font-medium text-ink">fintech</strong>,{" "}
          <strong className="font-medium text-ink">product</strong>, and{" "}
          <strong className="font-medium text-ink">AI</strong>. I turn data into a narrative that drives a
          decision, not just a dashboard.
        </p>
        <p>
          This past summer, I was a Venture Capital Summer Analyst at{" "}
          <a href="https://www.lightbank.com/" target="_blank" rel="noreferrer" className="text-ink hover:underline">
            Lightbank
          </a>{" "}
          in Chicago. Previously: research assistant at WashU Medicine.
        </p>
        <p>
          Available for Summer 2027 product, growth, and finance internships — reach me at{" "}
          <a href="mailto:jlee1@wustl.edu" className="text-ink underline">
            jlee1@wustl.edu
          </a>{" "}
          or on{" "}
          <a
            href="https://www.linkedin.com/in/jonathan-lee-washu/"
            target="_blank"
            rel="noreferrer"
            className="text-ink underline"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
    </div>
  );
}
