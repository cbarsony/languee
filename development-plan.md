# Languee - Development Plan: Minimal LLM from Scratch in Node.js/TypeScript

> **Goal:**  
> Languee will be a minimal working Large Language Model (LLM) application in Node/TypeScript for educational purposes. The implementation should mirror the core principles of real-world LLMs (like GPT), but keep things as simple and dependency-free as possible. All major elements (tokenization, embeddings, transformer layers, etc.) should be implemented from scratch with as few 3rd-party libraries as feasible.

---

## Milestones & Steps


### 1. **Project Setup**
- [x] Initialize a Node project (`npm init`, TypeScript config)
- [ ] Set up basic file/folder structure
- [ ] Implement a simple CLI or REPL for text input/output

---

### 2. **Tokenization Module**
- [ ] Implement a subword tokenizer (very basic BPE or WordPiece)
- [ ] Handle mapping between text ↔ tokens (encode/decode)
- [ ] Maintain a token vocabulary (static file or generate during training)
- [ ] Write unit tests for tokenization

---

### 3. **Embeddings**
- [ ] Create a trainable embedding matrix (e.g., size `[num_tokens][embedding_dim]`)
- [ ] Map input tokens to their embedding vectors
- [ ] Support updating embeddings during training

---

### 4. **Transformer Block (Core Model)**
- [ ] Implement a single transformer layer with:
    - [ ] Self-attention (dot-product attention; softmax)
    - [ ] Layer normalization
    - [ ] Feedforward (MLP) sub-layer
    - [ ] Skip connections
- [ ] Stack N layers for deeper models
- [ ] Support positional encoding (learned or sinusoidal)
- [ ] Write tests for attention and layer output

---

### 5. **Forward Pass / Generation**
- [ ] Implement a forward function to process tokens and output logits
- [ ] Use logits to predict next token (argmax or sampling)
- [ ] Implement simple greedy and sampling text-generation methods

---

### 6. **Training Loop**
- [ ] Use a very small dataset (e.g. a few sentences)
- [ ] Implement basic cross-entropy loss
- [ ] Backpropagation and gradient descent (SGD; no big frameworks)
- [ ] Update parameters (embeddings, weights) after each batch
- [ ] Track and log loss during training

---

### 7. **Inference & CLI Demo**
- [ ] Allow user to enter a prompt, tokenize, run model to generate new tokens
- [ ] Decode generated tokens to readable text
- [ ] Demo full LLM flow: prompt → tokens → embeddings → transformer → output

---

### 8. **Testing & Documentation**
- [ ] Document modules and data flow
- [ ] Write basic tests and sanity checks for each module
- [ ] Provide example data and usage instructions in README

---

## **Assumptions & Simplifications**
- Only basic math (rely on native TS/JS `Math`; implement tensors as nested arrays)
- All transformer, tokenization, and training code "from scratch" (no ML libraries)
- Hard-coded or miniaturized vocab and dataset for feasibility
- Model size, sequence length, and batch size kept small for educational runtime

---

](#)
