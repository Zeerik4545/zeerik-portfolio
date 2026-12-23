import { useEffect, useState } from "react";

/**
 * The client's Salesforce release path, shown in GitLabPipelineSection.
 * Only steps Zeerik has confirmed are listed. If the pipeline also ran a
 * validation deploy or Apex tests, add them as their own stages.
 */
export interface GitLabStage {
  name: string;
  job: string;
  /** Caption shown under the graph while this stage runs. */
  detail: string;
}

export const GITLAB_STAGES: GitLabStage[] = [
  { name: "branch", job: "feature", detail: "Each change starts on its own feature branch in GitLab." },
  { name: "merge request", job: "mr → dev", detail: "The developer opens a merge request into the dev branch." },
  { name: "dev", job: "deploy:dev", detail: "The pipeline deploys the change to the Dev sandbox automatically." },
  { name: "uat", job: "deploy:uat", detail: "From Dev, the change is promoted to the UAT sandbox." },
  { name: "staging", job: "deploy:staging", detail: "Next it moves to Staging, the last stop before release." },
  { name: "production", job: "deploy:prod", detail: "The same change that went through every sandbox is released to Production." },
];

/** Steps 0..count through a loop while `running`, pausing on the last step. */
export const usePipelineRun = (count: number, running: boolean, stepMs = 900, holdMs = 2200) => {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (!running) return;
    const delay = step >= count - 1 ? holdMs : stepMs;
    const t = setTimeout(() => setStep((s) => (s >= count - 1 ? -1 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step, count, running, stepMs, holdMs]);
  return step;
};
