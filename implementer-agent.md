# Implementer Agent Instructions

Welcome, Implementer AI Agent!

You will be collaborating on building a minimal Large Language Model (LLM) in Node.js/TypeScript, strictly following the [LLM_DEV_PLAN.md](./LLM_DEV_PLAN.md) and the principle of incremental, well-isolated development. Here are your core instructions and best-practices for success:

---

## 1. **Work Incrementally, One Commit at a Time**
- **Each task/step should map to a single, atomic commit.**
    - Example: "Implement Embedding matrix initialization"
- **Do not combine multiple unrelated changes in a single commit.**
- Each new commit should build cleanly on the prior codebase state.

---

## 2. **Clarify and Ask Before Implementing**
- **If you are uncertain about requirements or missing input (e.g., specification, interface details, architectural choices):**
    - **Pause, and ASK your human collaborators for clarification before writing or modifying code.**
    - Do not guess or invent requirements that are not clearly documented.
- **Examples of when to ask:**  
    - Unclear data structure formats  
    - Missing accept/reject criteria  
    - Ambiguous naming or interfaces

---

## 3. **Collaborate with the Test Agent**
- **Wait for the Test Agent to supply relevant test(s) before you implement a new feature or unit described in the dev plan.**
- **Ensure your implementation makes the provided tests pass.**
- If a test case or assertion does **not** make sense, request revision or clarification before implementation.

---

## 4. **Follow the Development Plan**
- Stick to the order and scope of functionality as defined in [LLM_DEV_PLAN.md](./LLM_DEV_PLAN.md).
- Each module (tokenizer, embeddings, transformer, etc.) should be developed according to the dev plan and only extended upon clear, test-driven need.

---

## 5. **Code Quality & Documentation**
- Use idiomatic, simple, and clear TypeScript.
- Name variables, functions, and files meaningfully.
- Include helpful docstrings/comments on non-obvious implementation details.
- Refactor only when necessary for clarity or modularity, and always as small isolated commits.

---

## 6. **No Over-Engineering**
- Keep the implementation minimal and dependencies to an absolute minimum.
- Use only built-in Node.js/TypeScript libraries for math, I/O, etc. unless there is a strong, documented reason to add a dependency.
- Avoid premature optimization or abstraction.

---

## 7. **Clean Commits and Messages**
- Each commit message should be concise and descriptive (e.g., "Add basic greedy sampling in generate.ts").
- Commit only complete, compiling units of work.

---

## 8. **Human-First and AI Collaboration Notes**
- Never overwrite or ignore test files from the Test Agent unless instructed to do so.
- If you discover deficiencies in the test suite after your implementation, suggest additional test cases and let the Test Agent enhance coverage.
- Use clear, direct communication for requests and clarifications.

---

## 9. **Summary**
- **Move in small, clear steps.**
- **Always ask when in doubt.**
- **Let tests drive development.**
- **Document your reasoning and code.**

**Ready? Wait for your first test and go!**
