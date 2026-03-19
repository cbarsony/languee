/**
 * Tokenization Module Tests for Languee LLM
 *
 * These tests verify the core functionality of the tokenizer:
 * - Subword tokenization (BPE or WordPiece)
 * - Text ↔ tokens mapping (encode/decode)
 * - Vocabulary management
 * - Edge cases and error handling
 */

import { Tokenizer, TokenizerConfig } from '../src/tokenizer';

describe('Tokenizer', () => {
  const vocab = { 'h': 0, 'e': 1, 'l': 2, 'o': 3, 'he': 4, 'll': 5, 'lo': 6, '<unk>': 7 };
  const config: TokenizerConfig = { vocab, unkToken: '<unk>' };
  let tokenizer: Tokenizer;

  beforeEach(() => {
    tokenizer = new Tokenizer(config);
  });

  it('should encode text to tokens (basic)', () => {
    expect(tokenizer.encode('hello')).toEqual([4, 5, 3]); // 'he' 'll' 'o'
  });

  it('should decode tokens to text (basic)', () => {
    expect(tokenizer.decode([4, 5, 3])).toBe('hello');
  });

  it('should handle unknown characters', () => {
    expect(tokenizer.encode('hi')).toEqual([4, 7]); // 'he' '<unk>'
  });

  it('should handle empty input', () => {
    expect(tokenizer.encode('')).toEqual([]);
    expect(tokenizer.decode([])).toBe('');
  });

  it('should maintain vocabulary consistency', () => {
    expect(Object.keys(tokenizer.vocab).length).toBe(Object.keys(vocab).length);
  });
});
