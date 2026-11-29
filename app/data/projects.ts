export type * from "./types";
import type { Project } from "./types";
import { blueOrigin } from "./case-studies/blue-origin";
import { uber } from "./case-studies/uber";
import { commit2fit } from "./case-studies/commit2fit";

/** Every case study, in the order the site lists them. Each one's copy lives in its own file in ./case-studies. */
export const projects: Project[] = [blueOrigin, uber, commit2fit];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
