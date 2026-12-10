import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function PipelineDiagram({ steps, caption }) {
  const reduced = usePrefersReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reduced) {
      setActiveStep(steps.length - 1);
      return undefined;
    }

    setActiveStep(0);
    const interval = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 1150);

    return () => window.clearInterval(interval);
  }, [reduced, steps]);

  const progress = steps.length > 1 ? (activeStep / (steps.length - 1)) * 100 : 0;

  return (
    <div className="pipeline-wrap">
      <div
        className="pipeline"
        role="img"
        aria-label={`RAG pipeline: ${steps.join(" to ")}`}
      >
        <div className="pipeline-rail" aria-hidden="true">
          <span style={{ "--progress": `${progress}%` }} />
        </div>

        <ol className="pipeline-steps" aria-hidden="true">
          {steps.map((step, index) => {
            const state =
              index === activeStep ? "is-active" : index < activeStep ? "is-done" : "";
            return (
              <li className={`pipeline-step ${state}`} key={step}>
                <span className="pipeline-node">
                  <span className="pipeline-node-core" />
                </span>
                <span className="pipeline-label">{step}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="pipeline-caption">{caption}</p>
    </div>
  );
}
