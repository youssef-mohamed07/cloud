export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type DiagramKey =
  | "server-hypervisor-vm"
  | "san-architecture"
  | "network-topology"
  | "raid-levels"
  | "iscsi-stack"
  | "fcoe-stack"
  | "clos-network"
  | "control-layer";

export interface Concept {
  /** Simple Arabic explanation */
  arabic: string;
  /** English technical definition */
  english: string;
  /** Real world analogy */
  analogy: string;
}

export interface Term {
  term: string;
  meaning: string;
  example: string;
}

export interface ComparisonColumn {
  title: string;
  highlight?: boolean;
}

export interface ComparisonTable {
  title: string;
  columns: string[]; // first column is the "feature/aspect" header
  rows: string[][]; // each row aligns with columns
}

export interface ExamFocus {
  mcqHints: string[];
  definitions: string[];
  mistakes: string[];
}

export interface Topic {
  id: string;
  title: string;
  /** Short list of sub-points shown as quick bullets */
  points?: string[];
  concept?: Concept;
  diagram?: DiagramKey;
  terms?: Term[];
  comparisons?: ComparisonTable[];
  examFocus?: ExamFocus;
}

export interface Week {
  number: number;
  slug: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  accent: "blue" | "cyan" | "purple";
  topics: Topic[];
}

export interface MCQ {
  id: string;
  week: number;
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  week: number;
  front: string;
  back: string;
}
