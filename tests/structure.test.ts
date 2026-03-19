/**
 * Basic File/Folder Structure Tests for Languee LLM
 *
 * These tests verify that the essential file/folder structure is present:
 * - src/ directory exists
 * - tests/ directory exists
 * - src contains module stubs for tokenizer, embeddings, transformer, etc.
 */

import * as fs from 'fs';
import * as path from 'path';

describe('Basic File/Folder Structure', () => {
  it('should have a src directory', () => {
    expect(fs.existsSync(path.join(__dirname, '../src'))).toBe(true);
  });

  it('should have a tests directory', () => {
    expect(fs.existsSync(path.join(__dirname, '../tests'))).toBe(true);
  });

  it('should have a tokenizer module stub', () => {
    expect(fs.existsSync(path.join(__dirname, '../src/tokenizer.ts'))).toBe(true);
  });

  it('should have an embeddings module stub', () => {
    expect(fs.existsSync(path.join(__dirname, '../src/embeddings.ts'))).toBe(true);
  });

  it('should have a transformer module stub', () => {
    expect(fs.existsSync(path.join(__dirname, '../src/transformer.ts'))).toBe(true);
  });
});
