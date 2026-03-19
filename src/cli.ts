
// Minimal CLI/REPL for Languee
import * as readline from 'readline';

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
	prompt: '> '
});

console.log('Languee CLI started. Type something and press Enter.');
rl.prompt();

rl.on('line', (line) => {
	const input = line.trim();
	if (input.length === 0) {
		console.log('(empty input)');
	} else {
		console.log(`You said: ${input}`);
	}
	rl.prompt();
});

rl.on('close', () => {
	console.log('Goodbye!');
	process.exit(0);
});
