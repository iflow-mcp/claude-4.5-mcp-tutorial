export type SupportedLanguage = 'typescript' | 'javascript' | 'python';

export enum Severity {
  CRITICAL = 'critical',
  MEDIUM = 'medium',
  LOW = 'low'
}

export interface CodeElement {
  type: 'function' | 'class' | 'method' | 'variable' | 'interface' | 'type';
  name: string;
  line: number;
  column: number;
  hasDocumentation: boolean;
  documentation?: string;
  signature?: string;
  filePath: string;
}

export interface AnalysisResult {
  language: SupportedLanguage;
  filePath: string;
  elements: CodeElement[];
  totalElements: number;
  documentedElements: number;
  documentationCoverage: number;
}

export interface MissingDocumentation {
  element: CodeElement;
  severity: Severity;
  reason: string;
}

export interface ImprovementSuggestion {
  element: CodeElement;
  currentDoc?: string;
  suggestedDoc: string;
  reason: string;
  severity: Severity;
}

export interface ParsedNode {
  type: string;
  name?: string;
  startPosition: { row: number; column: number };
  endPosition: { row: number; column: number };
  text: string;
  children?: ParsedNode[];
}