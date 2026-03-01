---
description: Generate a visual HTML implementation plan — detailed C#/.NET feature specification with state machines, code snippets, and edge cases
---
Load the visual-explainer skill, then generate a comprehensive visual implementation plan for `$@` as a self-contained HTML page.

Follow the visual-explainer skill workflow. Read the reference template, CSS patterns, and mermaid theming references before generating. Use an editorial or blueprint aesthetic, but vary fonts and palette from previous diagrams.

**Data gathering phase** — understand the context before designing:

1. **Parse the feature request.** Extract:
   - The core problem being solved
   - Desired user-facing behavior
   - Any constraints or requirements mentioned
   - Scope boundaries (what's explicitly out of scope)

2. **Read the relevant codebase.** Identify:
   - Files that will need modification (`.cs`, `.csproj`, `appsettings.json`, etc.)
   - Existing patterns to follow (DI registration, middleware ordering, options pattern, MediatR handlers)
   - Related functionality that the feature should integrate with
   - Types, interfaces, and APIs the feature must conform to
   - Target framework version and any framework-specific APIs available

3. **Understand the extension points.** Look for:
   - DI registration patterns (`IServiceCollection` extensions, lifetime scopes)
   - Middleware pipeline hooks
   - MediatR behaviors or pipeline behaviors
   - `IOptions<T>` configuration binding
   - Public APIs that might need extension
   - Test patterns used in the codebase (xUnit, NUnit, MSTest)

4. **Check for prior art.** Search for:
   - Similar features already implemented in the solution
   - Related issues or discussions
   - Existing code that can be reused or extended
   - Official Microsoft documentation for the patterns involved (`microsoft_docs_search`)

**Design phase** — work through the implementation before writing HTML:

1. **State design.** What new state variables are needed? What existing state is affected? Draw the state machine if behavior has multiple modes.

2. **API design.** What commands, endpoints, services, or handlers are added? What are the C# signatures? What are the error cases? Consider `CancellationToken` support, `IAsyncDisposable`, and nullable reference types.

3. **Integration design.** How does this feature interact with existing functionality? What DI registrations are needed? What middleware ordering constraints exist?

4. **Edge cases.** Walk through unusual scenarios: concurrent operations, error conditions, boundary values, user mistakes, configuration missing or invalid.

**Verification checkpoint** — before generating HTML, produce a structured fact sheet:
- Every state variable (new and modified) with its C# type and purpose
- Every function/endpoint/handler with its signature
- Every file that needs modification with the specific changes
- Every edge case with expected behavior
- Every assumption about the codebase that the plan relies on
Verify each against the code. If something cannot be verified, mark it as uncertain. This fact sheet is your source of truth during HTML generation.

**Diagram structure** — the page should include:

1. **Header** — feature name, one-line description, scope summary. *Visual treatment: use a distinctive header with monospace label ("Feature Plan", "Implementation Spec", etc.), large italic title, and muted subtitle.*

2. **The Problem** — side-by-side comparison panels showing current behavior vs. desired behavior. Use concrete C# examples, not abstract descriptions. Show what the code does step by step. *Visual treatment: two-column grid with rose-tinted "Before" header and sage-tinted "After" header.*

3. **State Machine** — Mermaid flowchart or stateDiagram showing the states and transitions. Label edges with the triggers (commands, events, conditions). *Wrap in `.mermaid-wrap` with zoom controls. Use `flowchart LR` instead of `stateDiagram-v2` if labels need special characters like colons or parentheses.*

4. **State Variables** — card grid showing new state and existing state (if modified). Use code blocks with proper `white-space: pre-wrap`. *Visual treatment: two cards side-by-side, elevated depth, monospace labels.*

5. **Modified Functions** — for each method/handler that needs changes, show:
   - Method name, class, and file path
   - Key C# code snippet (not full implementation — 10-20 lines showing the pattern)
   - Explanation of what changed and why
   *Visual treatment: file path as monospace dim text above code block.*

6. **Commands / API** — table with endpoint/handler name, parameters (C# types), and behavior description. Use `<code>` for technical names. *Visual treatment: bordered table with sticky header.*

7. **Edge Cases** — table listing scenarios and expected behaviors. Be thorough — include error conditions, concurrent operations, boundary values. *Visual treatment: same table style.*

8. **Test Requirements** — table or card grid showing test categories and specific tests to add. Group by: unit tests, integration tests, edge case tests. Reference xUnit/NUnit conventions used in the project. *Visual treatment: compact table with file references.*

9. **File References** — table mapping `.cs` files to the changes needed. Include file paths as VS Code links. *Visual treatment: compact reference table.*

10. **Implementation Notes** — callout boxes for:
    - Backward compatibility considerations (gold border)
    - Critical implementation warnings (rose border)
    - Performance considerations if relevant (amber border)
    - .NET version-specific notes if applicable

**Code block requirements:**
- Always use `white-space: pre-wrap` and `word-break: break-word`
- Include file path headers where relevant
- Keep snippets focused — show the pattern, not the full implementation
- Use C# conventions: PascalCase for public members, `_camelCase` for private fields

**Overflow prevention:**
- Apply `min-width: 0` on all grid/flex children
- Use `overflow-wrap: break-word` on all text containers
- Never use `display: flex` on `<li>` for markers — use absolute positioning
- Test tables with wide content don't overflow their container

Write to `diagrams/` with a descriptive filename (e.g., `feature-name-plan.html`). Open the result in the browser. Tell the user the file path.

Ultrathink.
