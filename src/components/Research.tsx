import Image from "next/image";

function ResearchLinks({
  demo,
  github,
  report,
}: {
  demo: string;
  github: string;
  report: string;
}) {
  return (
    <div className="text-links">
      <a href={demo}>Live Demo</a>
      <a href={github}>GitHub</a>
      <a href={report}>Research Report</a>
    </div>
  );
}

export function Research() {
  return (
    <section
      className="research section"
      id="research"
      tabIndex={-1}
      aria-labelledby="research-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <p className="label">Featured research</p>
          <h2 id="research-title">
            Research &amp; <em>evaluation.</em>
          </h2>
        </div>
        <article className="study study-sentra" id="sentra">
          <div className="study-copy">
            <p className="label">Independent undergraduate research</p>
            <h3>Sentra</h3>
            <p className="study-lead">AI-powered software security analyzer</p>
            <p>
              I built a Python security analysis prototype combining Bandit with
              an LLM reviewer. I implemented finding matching, evidence and API
              validation, and the evaluation workflow, then documented the
              methodology in a ten-page report.
            </p>
            <p>
              The exploratory pilot covered 12 cases across five vulnerability
              families. On the ten-case OWASP subset, scoped F1 was{" "}
              <strong>0.60 hybrid, 0.33 Bandit, and 0.44 LLM-only</strong>. The
              sample was small, the benchmark was public, and all three modes
              missed the labeled findings in the real-world example.
            </p>
            <p className="tech-line">
              Python · FastAPI · React · TypeScript · OpenAI API · Bandit
            </p>
            <ResearchLinks
              demo="https://sentra-lab.pages.dev/"
              github="https://github.com/ferchitp/Sentra"
              report="https://sentra-lab.pages.dev/research/sentra-research-report.pdf"
            />
          </div>
          <figure className="study-figure">
            <Image
              src="/research/sentra-owasp.svg"
              width={492}
              height={219}
              alt="OWASP subset comparison by precision, recall and F1. Hybrid F1 is 0.600, Bandit is 0.333, and the LLM is 0.444."
            />
            <figcaption>
              Sentra research report · Scoped results on the ten-case OWASP
              subset
            </figcaption>
          </figure>
        </article>
        <article className="study study-clariva" id="clariva">
          <div className="study-copy">
            <p className="label">
              Independent undergraduate research · December 2026
            </p>
            <h3>Clariva</h3>
            <p className="study-lead">
              Visual hallucinations in vision-language models
            </p>
            <p>
              I studied image degradation, misleading textual cues, and
              evidence-grounded prompting using 32 human-reviewed photographs.
              Six conditions produced 48 development and 144 held-out
              evaluations. I implemented annotation validation and the
              pixel-contrast measure and built visual comparisons for the
              research dashboard.
            </p>
            <p>
              On 24 held-out photographs, a misleading cue under blur raised
              false-positive yield from <strong>16.7% to 33.3%</strong>.
              Grounding lowered it to <strong>25.0%</strong> through one extra
              abstention. Correct answers stayed at <strong>19/24</strong>,
              while coverage fell from 23/24 to 22/24. The findings describe
              this small cohort and one model snapshot.
            </p>
            <p className="tech-line">
              Python · Pillow · OpenAI API · Multimodal AI · Model evaluation
            </p>
            <ResearchLinks
              demo="https://clariva-lab.pages.dev/"
              github="https://github.com/ferchitp/clariva-showcase"
              report="https://clariva-lab.pages.dev/assets/clariva-manuscript.pdf"
            />
          </div>
          <figure className="study-figure">
            <Image
              src="/research/clariva-results.png"
              width={695}
              height={589}
              alt="Clariva held-out results across six experimental conditions, comparing error, uncertainty, coverage and correct answers."
            />
            <figcaption>
              Clariva research manuscript · Held-out experiment
            </figcaption>
          </figure>
        </article>
        <article className="bert" id="bert">
          <div>
            <p className="label">
              Course-based research · CS 4804 Introduction to Artificial
              Intelligence
            </p>
            <h3>
              Temporal generalization in hyperpartisan news classification
            </h3>
            <p>
              I fine-tuned BERT-base on a dataset of 2,196 headlines, training
              on 2014–2016 and evaluating on 1,465 later headlines. I compared
              precision, recall, F1, and errors across time. Hyperpartisan
              recall fell from <strong>73.8% to 58.5%</strong> across two later
              periods. The periods had different sample sizes and label mixes,
              and the comparison used one checkpoint.
            </p>
            <p className="tech-line">
              Python · BERT · Hugging Face Transformers · Natural language
              processing
            </p>
            <div className="text-links">
              <a href="https://ferchitp.github.io/bert-headline-evaluation/">
                Live case study
              </a>
              <a href="https://github.com/ferchitp/bert-headline-evaluation">
                GitHub
              </a>
            </div>
          </div>
          <dl className="bert-metrics">
            <div>
              <dt>2017–2020</dt>
              <dd>73.8%</dd>
            </div>
            <div>
              <dt>2021–2022</dt>
              <dd>58.5%</dd>
            </div>
            <div className="bert-caption">
              <dt>Metric</dt>
              <dd>Hyperpartisan recall</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
