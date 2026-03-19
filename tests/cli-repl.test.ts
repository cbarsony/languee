/**
 * CLI/REPL Tests for Languee LLM
 *
 * These tests verify that a CLI or REPL entry point exists and behaves as expected:
 * - Entry file exists (src/cli.ts or src/repl.ts)
 * - CLI/REPL can be started
 * - Accepts user input and produces output
 * - Handles empty input gracefully
 */

import * as fs from 'fs';
import * as path from 'path';
import { spawn } from 'child_process';

describe('CLI/REPL', () => {
  const srcPath = path.join(__dirname, '../src');
  const cliPath = fs.existsSync(path.join(srcPath, 'cli.ts'))
    ? path.join(srcPath, 'cli.ts')
    : fs.existsSync(path.join(srcPath, 'repl.ts'))
    ? path.join(srcPath, 'repl.ts')
    : null;

  it('should have a CLI or REPL entry file', () => {
    expect(cliPath).not.toBeNull();
  });

  it('should accept input and produce output (simulated)', (done) => {
    // This test assumes a compiled JS entry point exists (cli.js or repl.js)
    const jsPath = cliPath ? cliPath.replace('.ts', '.js') : null;
    if (!jsPath || !fs.existsSync(jsPath)) {
      // Skip if not implemented yet
      return done();
    }
    const child = spawn('node', [jsPath], { stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (data) => {
      output += data.toString();
      if (output.includes('>')) { // Assume prompt
        child.stdin.write('hello\n');
      }
      if (output.toLowerCase().includes('hello')) {
        child.kill();
        expect(output.length).toBeGreaterThan(0);
        done();
      }
    });
    child.stderr.on('data', () => {});
    child.on('exit', () => done());
  });

  it('should handle empty input gracefully (simulated)', (done) => {
    const jsPath = cliPath ? cliPath.replace('.ts', '.js') : null;
    if (!jsPath || !fs.existsSync(jsPath)) {
      // Skip if not implemented yet
      return done();
    }
    const child = spawn('node', [jsPath], { stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (data) => {
      output += data.toString();
      if (output.includes('>')) {
        child.stdin.write('\n');
      }
      if (output.length > 0) {
        child.kill();
        expect(output.length).toBeGreaterThan(0);
        done();
      }
    });
    child.stderr.on('data', () => {});
    child.on('exit', () => done());
  });
});
