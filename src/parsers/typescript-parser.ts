import Parser from 'tree-sitter';
import TypeScript from 'tree-sitter-typescript';
import { BaseParser } from './base-parser.js';
import { CodeElement } from '../types/index.js';

export class TypeScriptParser extends BaseParser {
  constructor() {
    super('typescript');
  }

  setLanguage(): void {
    this.parser.setLanguage(TypeScript.typescript);
  }

  extractElements(tree: Parser.Tree, sourceCode: string, filePath: string): CodeElement[] {
    const elements: CodeElement[] = [];
    const cursor = tree.walk();

    const visit = (node: Parser.SyntaxNode) => {
      const element = this.nodeToElement(node, sourceCode, filePath);
      if (element) {
        elements.push(element);
      }

      for (const child of node.children) {
        visit(child);
      }
    };

    visit(cursor.currentNode);
    return elements;
  }

  private nodeToElement(node: Parser.SyntaxNode, sourceCode: string, filePath: string): CodeElement | null {
    const typeMap: Record<string, CodeElement['type']> = {
      'function_declaration': 'function',
      'method_definition': 'method',
      'class_declaration': 'class',
      'interface_declaration': 'interface',
      'type_alias_declaration': 'type',
      'lexical_declaration': 'variable',
      'variable_declaration': 'variable'
    };

    const elementType = typeMap[node.type];
    if (!elementType) return null;

    const nameNode = node.childForFieldName('name');
    if (!nameNode) return null;

    const name = this.nodeToString(nameNode, sourceCode);
    const { has, doc } = this.hasDocumentation(node, sourceCode);

    return {
      type: elementType,
      name,
      line: node.startPosition.row + 1,
      column: node.startPosition.column,
      hasDocumentation: has,
      documentation: doc,
      signature: this.extractSignature(node, sourceCode),
      filePath
    };
  }

  hasDocumentation(node: Parser.SyntaxNode, sourceCode: string): { has: boolean; doc?: string } {
    const doc = this.extractDocComment(node, sourceCode);
    return { has: !!doc, doc };
  }

  private extractSignature(node: Parser.SyntaxNode, sourceCode: string): string {
    const firstLine = this.nodeToString(node, sourceCode).split('\n')[0];
    return firstLine.trim();
  }
}