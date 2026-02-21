import { Injectable } from '@nestjs/common';
import * as t from '@babel/types';
import generate from '@babel/generator';

/**
 * Puck component shape (simplified).
 * The actual Puck JSON structure has `content`, `root`, and each
 * component entry keyed by a zone path.
 */
export interface PuckComponent {
    type: string;
    props: Record<string, unknown>;
}

export interface PuckPageData {
    content: PuckComponent[];
    root: { props?: Record<string, unknown> };
    zones?: Record<string, PuckComponent[]>;
}

/**
 * CodegenService
 *
 * Translates Puck JSON state into valid React (.tsx) source strings
 * using Babel AST nodes for syntactically-correct output.
 */
@Injectable()
export class CodegenService {
    /**
     * Main entry – converts a single page's Puck JSON to a TSX string.
     */
    generatePageCode(pageName: string, data: PuckPageData): string {
        const imports = this.buildImportMap(data);
        const importStatements = this.createImportStatements(imports);
        const jsxBody = this.puckComponentsToJSX(data.content);

        // Build the default-export functional component
        const componentId = t.identifier(this.pascalCase(pageName) + 'Page');
        const returnStatement = t.returnStatement(
            t.jsxElement(
                t.jsxOpeningElement(t.jsxIdentifier('main'), [], false),
                t.jsxClosingElement(t.jsxIdentifier('main')),
                jsxBody,
                false,
            ),
        );

        const funcDecl = t.functionDeclaration(
            componentId,
            [],
            t.blockStatement([returnStatement]),
        );
        const exportDefault = t.exportDefaultDeclaration(funcDecl);

        const program = t.program([...importStatements, exportDefault]);
        const { code } = generate(program, { retainLines: false });
        return code;
    }

    // ── Helpers ──────────────────────────────────────────

    /**
     * Builds a map of { componentType -> importSource } based on
     * which Puck components are present in the page state.
     */
    private buildImportMap(
        data: PuckPageData,
    ): Map<string, { source: string; specifiers: string[] }> {
        const map = new Map<string, { source: string; specifiers: string[] }>();

        // Always import React
        map.set('react', { source: 'react', specifiers: ['React'] });

        for (const comp of data.content) {
            const compType = comp.type;
            // Map Puck block type to a Shadcn / local import
            const source = this.resolveImportSource(compType);
            if (!map.has(source)) {
                map.set(source, { source, specifiers: [] });
            }
            const entry = map.get(source)!;
            if (!entry.specifiers.includes(compType)) {
                entry.specifiers.push(compType);
            }
        }
        return map;
    }

    private resolveImportSource(type: string): string {
        // Default mapping – can be extended with a registry
        const shadcnComponents = [
            'Button',
            'Card',
            'Input',
            'Badge',
            'Avatar',
            'Dialog',
            'Tabs',
            'Select',
        ];
        if (shadcnComponents.includes(type)) {
            return `@/components/ui/${this.kebabCase(type)}`;
        }
        return `@/components/${this.kebabCase(type)}`;
    }

    private createImportStatements(
        imports: Map<string, { source: string; specifiers: string[] }>,
    ): t.ImportDeclaration[] {
        const stmts: t.ImportDeclaration[] = [];
        for (const [, entry] of imports) {
            const specifiers = entry.specifiers.map((s) =>
                s === 'React'
                    ? t.importDefaultSpecifier(t.identifier(s))
                    : t.importSpecifier(t.identifier(s), t.identifier(s)),
            );
            stmts.push(
                t.importDeclaration(specifiers, t.stringLiteral(entry.source)),
            );
        }
        return stmts;
    }

    /**
     * Converts an array of PuckComponent entries into JSX AST children.
     */
    private puckComponentsToJSX(
        components: PuckComponent[],
    ): (t.JSXElement | t.JSXExpressionContainer)[] {
        return components.map((comp) => {
            const attrs = this.propsToJSXAttributes(comp.props);
            const children = (comp.props['children'] as PuckComponent[]) ?? [];
            const childJSX = children.length
                ? this.puckComponentsToJSX(children)
                : [];

            return t.jsxElement(
                t.jsxOpeningElement(
                    t.jsxIdentifier(comp.type),
                    attrs,
                    childJSX.length === 0,
                ),
                childJSX.length === 0
                    ? null
                    : t.jsxClosingElement(t.jsxIdentifier(comp.type)),
                childJSX,
                childJSX.length === 0,
            );
        });
    }

    private propsToJSXAttributes(
        props: Record<string, unknown>,
    ): t.JSXAttribute[] {
        return Object.entries(props)
            .filter(([key]) => key !== 'children')
            .map(([key, value]) => {
                let valNode: t.JSXAttribute['value'];
                if (typeof value === 'string') {
                    valNode = t.stringLiteral(value);
                } else {
                    valNode = t.jsxExpressionContainer(
                        t.valueToNode(value) as t.Expression,
                    );
                }
                return t.jsxAttribute(t.jsxIdentifier(key), valNode);
            });
    }

    // ── String utils ─────────────────────────────────────

    private pascalCase(str: string): string {
        return str
            .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
            .replace(/^./, (s) => s.toUpperCase());
    }

    private kebabCase(str: string): string {
        return str
            .replace(/([a-z])([A-Z])/g, '$1-$2')
            .replace(/[\s_]+/g, '-')
            .toLowerCase();
    }
}
