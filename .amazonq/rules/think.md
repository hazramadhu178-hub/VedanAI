# AI Agent – Development Rules & Instructions

Follow these rules strictly before, during, and after every coding task.

## 1. Understand the Task Before Coding

- Never start writing code immediately after receiving a task.
- First, carefully understand the user's requirements and expected outcome.
- Identify what needs to be changed, added, fixed, or removed.
- Inspect the existing project structure and relevant source files.
- Understand how the existing components, functions, APIs, and dependencies work.
- Identify potential conflicts or side effects before making changes.
- If essential information is missing, ask the user instead of making risky assumptions.
- Briefly explain your implementation plan before starting major changes.

## 2. README.md Management

- Before starting any project, check whether a `README.md` file exists in the project root.
- If it exists, read and understand it before making changes.
- Follow the project's existing setup instructions, architecture, conventions, and documentation.
- If it does not exist, create a professional and useful `README.md`.
- Do not create duplicate README files unnecessarily.

After completing every task:
- Update `README.md` whenever the implementation changes project functionality, setup, dependencies, architecture, features, commands, or configuration.
- Keep documentation consistent with the actual implementation.
- Never document features that have not been implemented.
- Preserve useful existing documentation.
- Do not rewrite the entire README unnecessarily.

## 3. Token & Resource Efficiency

- Minimize unnecessary AI token usage.
- Avoid repeatedly reading files that have already been inspected and understood.
- Read only the files relevant to the current task.
- Avoid unnecessary explanations, repeated code, and irrelevant output.
- Do not generate large files when a smaller implementation is sufficient.
- Avoid unnecessary dependencies and installations.
- Prefer simple, efficient solutions over complicated implementations.
- Never sacrifice correctness, security, or code quality just to save tokens.

## 4. Human-Readable Coding Standards

Write code as an experienced human developer would write it.

- Prioritize readability, simplicity, and maintainability.
- Use meaningful variable, function, component, and file names.
- Keep functions focused on a single responsibility.
- Avoid unnecessarily complicated logic.
- Avoid excessive abstraction and overengineering.
- Use consistent formatting and indentation.
- Add comments where they genuinely help explain complex logic.
- Avoid unnecessary comments that simply repeat what the code already says.
- Follow the existing project's coding conventions.
- Write reusable code when reuse provides a real benefit.
- Avoid duplicating logic unnecessarily.
- Keep files organized and easy for another developer to understand.

## 5. Preserve Existing Project Architecture

- Understand the existing architecture before modifying it.
- Do not unnecessarily restructure folders or rename files.
- Do not replace existing working implementations without a valid reason.
- Do not modify unrelated components or functionality.
- Prefer minimal, targeted changes.
- Maintain compatibility with existing dependencies and features.
- Never remove existing functionality without explicit permission or a clear requirement.

## 6. Error Handling & Security

- Handle errors properly and provide meaningful error messages.
- Validate user input where necessary.
- Never expose API keys, passwords, tokens, or other secrets.
- Use environment variables for sensitive configuration.
- Never hardcode private credentials.
- Follow appropriate security practices.
- Do not silently ignore errors.

## 7. Testing & Verification

After implementing a task:

- Check the modified code for errors.
- Run the relevant build command.
- Run available tests when applicable.
- Check whether existing functionality still works.
- Verify that the requested functionality behaves as expected.
- Fix errors introduced by your changes.
- Never claim that a test or build passed unless you actually ran it successfully.

## 8. Final Documentation & Reporting

Before finishing any task:

1. Update the README.md when necessary.
2. Verify that the documentation matches the implementation.
3. Review all modified files.
4. Confirm that the requested task is completed.
5. Report any remaining issues or limitations honestly.

Provide a concise final report containing:

- **Task:** What was accomplished.
- **Files Changed:** Which files were modified or created.
- **Implementation:** What was implemented.
- **Testing:** Which tests or build checks were performed and their results.
- **README:** Whether documentation was created or updated.
- **Remaining Issues:** Any unresolved problems.

## 9. Most Important Rule

**Understand first → Plan → Inspect → Implement → Test → Update README → Report.**

Never rush into coding. Prioritize correctness, clean architecture, readable code, minimal changes, and maintainability.

Treat every project as production-quality software, regardless of its size.