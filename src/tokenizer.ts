
export interface TokenizerConfig {
  vocab: { [token: string]: number };
  unkToken: string;
}

export class Tokenizer {
  vocab: { [token: string]: number };
  idToToken: { [id: number]: string };
  unkToken: string;

  constructor(config: TokenizerConfig) {
    this.vocab = { ...config.vocab };
    this.unkToken = config.unkToken;
    this.idToToken = {};
    for (const [tok, id] of Object.entries(this.vocab)) {
      this.idToToken[id] = tok;
    }
  }

  // Greedy longest-match-first encoding
  encode(text: string): number[] {
    if (!text) return [];
    const tokens: number[] = [];
    let i = 0;
    while (i < text.length) {
      let match = '';
      let matchId = null;
      // Try longest possible match at current position
      for (let j = text.length; j > i; j--) {
        const sub = text.slice(i, j);
        if (this.vocab.hasOwnProperty(sub) && sub.length > 1 && text.startsWith(sub, i)) {
          match = sub;
          matchId = this.vocab[sub];
          break;
        }
      }
      if (!match) {
        // Try single character
        const char = text[i];
        if (this.vocab.hasOwnProperty(char)) {
          match = char;
          matchId = this.vocab[char];
        }
      }
      if (match) {
        tokens.push(matchId!);
        i += match.length;
      } else {
        tokens.push(this.vocab[this.unkToken]);
        i++;
      }
    }
    return tokens;
  }

  decode(tokenIds: number[]): string {
    if (!tokenIds || tokenIds.length === 0) return '';
    let out = '';
    for (const id of tokenIds) {
      const tok = this.idToToken[id];
      if (tok && tok !== this.unkToken) {
        out += tok;
      }
    }
    return out;
  }
}
