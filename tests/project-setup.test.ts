/**
 * Project Setup Tests for Languee LLM
 *
 * These tests verify that the initial project setup is correct:
 * - Node.js project is initialized (package.json exists)
 * - TypeScript config exists (tsconfig.json)
 * - Basic file/folder structure is present
 * - CLI/REPL entry point exists
 */

import * as fs from 'fs';
import * as path from 'path';

describe('Project Setup', () => {
  it('should have a package.json file', () => {
    expect(fs.existsSync(path.join(__dirname, '../package.json'))).toBe(true);
  });

  it('should have a tsconfig.json file', () => {
    expect(fs.existsSync(path.join(__dirname, '../tsconfig.json'))).toBe(true);
  });

  it('should have a src directory', () => {
    expect(fs.existsSync(path.join(__dirname, '../src'))).toBe(true);
  });

  it('should have a CLI or REPL entry point (cli.ts or repl.ts)', () => {
    const srcPath = path.join(__dirname, '../src');
    const hasCli = fs.existsSync(path.join(srcPath, 'cli.ts'));
    const hasRepl = fs.existsSync(path.join(srcPath, 'repl.ts'));
    expect(hasCli || hasRepl).toBe(true);
  });
});
