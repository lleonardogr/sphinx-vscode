// The welcome banner of Run in Terminal: Sphinx in block letters, the challenge, its language and compiler,
// and what to press. Pure text with ANSI colors, so it works the same in every theme and is easy to test.
import { tr } from './i18n';

export const BOLD = '\x1b[1m';
export const DIM = '\x1b[2m';
export const RED = '\x1b[31m';
export const GREEN = '\x1b[32m';
export const YELLOW = '\x1b[33m';
export const CYAN = '\x1b[36m';
export const RESET = '\x1b[0m';

/** Each letter of SPHINX, five rows tall; every █ is drawn twice as wide, so the letters look square. */
const LETTERS: string[][] = [
  ['###', '#  ', '###', '  #', '###'],
  ['###', '# #', '###', '#  ', '#  '],
  ['# #', '# #', '###', '# #', '# #'],
  ['###', ' # ', ' # ', ' # ', '###'],
  ['#  #', '## #', '# ##', '#  #', '#  #'],
  ['# #', '# #', ' # ', '# #', '# #'],
];

/** A sphinx lying down, facing left, five rows like the letters. */
const SPHINX = [
  '  ▄▀▀▀▄          ',
  ' ▐▌▀ ▀▐▌         ',
  '  █▄▀▄█▄▄▄▄▄▄▄   ',
  ' ▄█████████████▄ ',
  ' ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀ ',
];

const WORD = LETTERS[0].map((_, row) => LETTERS.map((l) => l[row].replace(/#/g, '██').replace(/ /g, '  ')).join(' '));
const WORD_WIDTH = WORD[0].length;
const SPHINX_WIDTH = SPHINX[0].length;

/** The banner's widest inner width; narrower terminals get a narrower box, then the compact header. */
const MAX_INNER = 70;
const LETTERS_INNER = WORD_WIDTH + 4;
const MASCOT_INNER = WORD_WIDTH + SPHINX_WIDTH + 6;

/** The width a string takes on screen: without its color codes, and counting each character once. */
export function visibleWidth(s: string): number {
  return Array.from(s.replace(/\x1b\[[0-9;]*m/g, '')).length;
}

/** `s` cut to `width` columns, with an ellipsis when it was longer (for plain text without colors). */
function fit(s: string, width: number): string {
  const chars = Array.from(s);
  return chars.length <= width ? s : chars.slice(0, Math.max(0, width - 1)).join('') + '…';
}

export interface BannerInfo {
  /** The challenge's title. */
  title: string;
  /** The language and compiler, such as "C# · .NET SDK 11.0.100". */
  toolchain: string;
}

/** The banner for a terminal `columns` wide, one string per line, with colors. */
export function bannerLines(info: BannerInfo, columns: number): string[] {
  const inner = Math.min(MAX_INNER, columns - 2);
  if (inner < LETTERS_INNER) {
    return compactHeader(info, columns);
  }
  const row = (content: string) => `${DIM}│${RESET}${content}${' '.repeat(Math.max(0, inner - visibleWidth(content)))}${DIM}│${RESET}`;
  const withMascot = inner >= MASCOT_INNER;
  const lines = [`${DIM}╭${'─'.repeat(inner)}╮${RESET}`, row('')];
  for (let i = 0; i < WORD.length; i++) {
    const gap = withMascot ? ' '.repeat(inner - 4 - WORD_WIDTH - SPHINX_WIDTH) : '';
    lines.push(row(`  ${CYAN}${BOLD}${WORD[i]}${RESET}${withMascot ? `${gap}${YELLOW}${SPHINX[i]}${RESET}` : ''}`));
  }
  lines.push(row(''));
  lines.push(row(`  ${BOLD}${fit(info.title, inner - 4)}${RESET}`));
  lines.push(row(`  ${DIM}${fit(info.toolchain, inner - 4)}${RESET}`));
  lines.push(row(''));
  lines.push(`${DIM}╰${'─'.repeat(inner)}╯${RESET}`);
  return lines;
}

/** One framed line with the title and the toolchain, for terminals too narrow for the letters. */
function compactHeader(info: BannerInfo, columns: number): string[] {
  const width = Math.max(10, columns);
  return [`${CYAN}${BOLD}▶ ${fit(info.title, width - 2)}${RESET}`, `${DIM}${fit(info.toolchain, width)}${RESET}`];
}

/** What to press, shown once the program starts. */
export function keyHints(): string[] {
  return [
    `${CYAN}●${RESET} ${tr('Type the input and press Enter.', 'Digite a entrada e aperte Enter.')}`,
    `${CYAN}●${RESET} ${DIM}${tr('Ctrl+D ends the input · Ctrl+C stops the program', 'Ctrl+D encerra a entrada · Ctrl+C para o programa')}${RESET}`,
  ];
}

/** A duration such as "2.1 s" or "0.04 s" ("2,1 s" in Portuguese). */
export function seconds(ms: number): string {
  const s = ms / 1000;
  const text = s >= 1 ? s.toFixed(1) : s.toFixed(2);
  return `${tr(text, text.replace('.', ','))} s`;
}
