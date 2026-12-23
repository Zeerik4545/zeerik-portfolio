import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { CheckCircle2, Circle, Loader2, GitBranch, Zap, Route } from "lucide-react";
import { GITLAB_STAGES, usePipelineRun } from "./pipelineData";

type Status = "pending" | "running" | "passed";

const StatusIcon = ({ status }: { status: Status }) =>
  status === "passed" ? <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-label="passed" />
  : status === "running" ? <Loader2 className="w-5 h-5 text-sky-500 animate-spin" aria-label="running" />
  : <Circle className="w-5 h-5 text-muted-foreground/60" aria-label="pending" />;

const WHAT_I_DID = [
  { icon: GitBranch, title: "Set up GitLab", text: "Set up the client's GitLab repository for Salesforce, with feature branches merging into a shared dev branch." },
  { icon: Zap, title: "Automated the deploy", text: "Built the pipeline so a merge request into dev deploys the change to the Dev sandbox automatically." },
  { icon: Route, title: "Defined the path to Production", text: "Connected UAT, Staging and Production, so every change goes through the same environments in the same order." },
];

/**
 * CI/CD case study: what was built, then the pipeline itself, modelled on
 * GitLab's pipeline graph. Stages run left to right with a caption explaining
 * the current one. Stacks vertically below xl so every stage stays visible.
 */
export const GitLabPipelineSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const n = GITLAB_STAGES.length;
  // step = index of the stage currently running; n = all passed
  const live = usePipelineRun(n + 1, inView && !reduce, 2200, 4000);
  const step = reduce ? n : live;
  const allPassed = step >= n;
  const statusOf = (i: number): Status => (i < step ? "passed" : i === step ? "running" : "pending");
  const caption = allPassed
    ? "Released. Every change follows this same route, with its history in GitLab."
    : GITLAB_STAGES[Math.max(step, 0)].detail;

  return (
    <section id="pipeline" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Case study · Salesforce DevOps</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            I built a client's release path, <span className="text-primary md:block">from branch to Production</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            I set up GitLab and a CI/CD pipeline for a client's Salesforce org. Each change now goes through Dev, UAT and Staging before it goes live.
          </p>
        </div>

        <h3 className="text-sm font-semibold text-foreground mb-4">What I did</h3>
        <ol className="grid md:grid-cols-3 gap-4 mb-12">
          {WHAT_I_DID.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border bg-card/80 p-6">
              <Icon className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
              <h4 className="font-semibold text-foreground mb-2">{title}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>

        <h3 className="text-sm font-semibold text-foreground mb-4">How a change reaches Production</h3>
        <div ref={ref} className="rounded-2xl border border-border bg-card/90 overflow-hidden">
          {/* min-height keeps the graph still when the caption wraps */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 min-h-[112px] sm:min-h-[60px] border-b border-border">
            <span className={`self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${allPassed ? "bg-emerald-500/15 text-emerald-500" : "bg-sky-500/15 text-sky-500"}`}>
              {allPassed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {allPassed ? "passed" : "running"}
            </span>
            <p className="text-sm text-foreground">{caption}</p>
          </div>

          <ol className="flex flex-col xl:flex-row p-6">
            {GITLAB_STAGES.map((stage, i) => (
              <li key={stage.name} className="relative xl:flex-1 min-w-0 pb-6 last:pb-0 xl:pb-0 xl:pr-5 xl:last:pr-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-1">{stage.name}</div>
                <div className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm xl:text-xs font-mono transition-colors duration-300 ${statusOf(i) === "running" ? "border-sky-500/60 bg-sky-500/5" : "border-border bg-background/60"}`}>
                  <span className="shrink-0"><StatusIcon status={statusOf(i)} /></span>
                  <span className="text-foreground whitespace-nowrap">{stage.job}</span>
                </div>
                {i < n - 1 && (
                  <div aria-hidden="true" className={`hidden xl:block absolute right-0 bottom-[18px] w-5 h-0.5 transition-colors duration-300 ${i < step ? "bg-emerald-500/60" : "bg-border"}`} />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
