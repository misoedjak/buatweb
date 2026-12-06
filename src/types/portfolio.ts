export type ClusterId =
  | "cluster-lighthouse"
  | "cluster-nova"
  | "cluster-maganta"
  | "cluster-cab-store"
  | "cluster-cab-eraport"
  | "cluster-cab-ops"
  | "cluster-dcika"
  | "cluster-dmcatering";

export type SectionId =
  | "hero"
  | "introduction"
  | "work"
  | "capabilities"
  | "experience"
  | "toolkit"
  | "lab"
  | "contact";

export interface SubsystemItem {
  name: string;
  url?: string;
  description: string;
  achievement?: string;
  stack: string[];
}

export interface VisualAsset {
  src?: string;
  title: string;
  caption: string;
  type: "authentic-capture" | "interactive-architecture" | "system-simulation";
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  category: string;
  role?: string;
  year: string;
  projectStatus: string;
  audience: string;
  headline: string;
  description: string;
  problemSolved: string;
  technologies: string[];
  coreFeatures: string[];
  clusterId: ClusterId;
  clusterCoordinates: [number, number, number];
  accentColor: string;
  liveUrl?: string;
  subsystems?: SubsystemItem[];
  visuals: VisualAsset[];
  caseStudy: {
    introduction: string;
    problemOrOpportunity: string;
    engineeringApproach: string;
    architectureLayers: {
      layer: string;
      component: string;
      specification: string;
    }[];
    verifiedOutcomes: {
      metric: string;
      label: string;
      context: string;
    }[];
    visualMode:
      | "knowledge-graph"
      | "curriculum-blocks"
      | "stage-rig"
      | "enterprise-surfaces"
      | "native-desktop"
      | "ux-flow";
  };
}

export interface CapabilityItem {
  number: string;
  title: string;
  deliverable: string;
  description: string;
  clientOutcome: string;
  clusterFocus: ClusterId[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export interface ToolkitGroup {
  index: string;
  category: string;
  description: string;
  items: string[];
}

export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  domain: string;
  status: string;
  summary: string;
  realWorldApplication: string;
  technicalNotes: string[];
  stack: string[];
}
