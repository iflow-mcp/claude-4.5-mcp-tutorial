import { z } from 'zod';
import { CodebaseAnalyzer } from '../analyzers/codebase-analyzer.js';
import { MarkdownGenerator } from '../generators/markdown-generator.js';

export const GenerateDocumentationSchema = z.object({
  path: z.string().describe('Path to file or directory to document'),
  format: z.enum(['markdown']).default('markdown').describe('Output format for documentation')
});

export type GenerateDocumentationInput = z.infer<typeof GenerateDocumentationSchema>;

export async function generateDocumentation(input: GenerateDocumentationInput) {
  try {
    const analyzer = new CodebaseAnalyzer();
    const results = await analyzer.analyzePath(input.path);

    if (results.length === 0) {
      return {
        success: false,
        error: 'No supported source files found in the specified path'
      };
    }

    const generator = new MarkdownGenerator();
    const documentation = generator.generateDocumentation(results);

    return {
      success: true,
      documentation,
      stats: {
        filesProcessed: results.length,
        totalElements: results.reduce((sum, r) => sum + r.totalElements, 0),
        documentationCoverage: (results.reduce((sum, r) => sum + r.documentationCoverage, 0) / results.length).toFixed(2) + '%'
      }
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
}