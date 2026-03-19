# Languee: Minimal LLM in Node.js/TypeScript

Languee is an educational project that implements a minimal Large Language Model (LLM) from scratch in Node.js/TypeScript. The goal is to mirror the core principles of real-world LLMs (like GPT) while keeping the code simple, dependency-free, and easy to understand.

## Features
- Subword tokenization (very basic BPE/WordPiece)
- Static token vocabulary
- Embedding matrix for tokens
- Minimal transformer block (self-attention, layer norm, feedforward, skip connections)
- Simple CLI/REPL for text input/output
- Greedy and sampling-based text generation
- Basic training loop with cross-entropy loss and SGD

## Project Structure
```
languee/
├── src/
│   ├── cli.ts           # CLI/REPL entry point
│   ├── tokenizer.ts     # Subword tokenizer
│   ├── embeddings.ts    # Embedding matrix
│   ├── transformer.ts   # Transformer block
│   └── ...
├── tests/               # Unit tests
├── package.json         # Node.js project config
├── tsconfig.json        # TypeScript config
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

## Getting Started
1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Build the project:**
   ```sh
   npx tsc
   ```
3. **Run the CLI:**
   ```sh
   node dist/cli.js
   ```
4. **Run tests:**
   ```sh
   npx jest
   ```

## Development Plan
See [development-plan.md](./development-plan.md) for milestones and implementation steps.

## Principles
- Minimal dependencies (only Node.js/TypeScript, Jest for testing)
- Each module is implemented from scratch
- Small, hard-coded vocab and dataset for simplicity
- Code and tests are well-documented and easy to follow

## License
MIT License
