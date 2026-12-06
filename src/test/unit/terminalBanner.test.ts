import { strict as assert } from 'assert';
import { describe, it } from 'node:test';
import { setLanguage } from '../../i18n';
import { bannerLines, seconds, visibleWidth } from '../../terminalBanner';

const info = { title: 'Par ou ímpar', toolchain: 'C# · .NET SDK 11.0.100' };
const plain = (lines: string[]) => lines.map((l) => l.replace(/\x1b\[[0-9;]*m/g, ''));

describe('Run in Terminal banner', () => {
  it('draws SPHINX and a sphinx in a box when the terminal is wide, every line the same width', () => {
    const lines = bannerLines(info, 120);
    assert.ok(lines.every((l) => visibleWidth(l) === 72), plain(lines).join('\n'));
    assert.match(plain(lines).join('\n'), /▄▀▀▀▄/);
    assert.ok(plain(lines).some((l) => l.includes('Par ou ímpar')));
    assert.ok(plain(lines).some((l) => l.includes('C# · .NET SDK 11.0.100')));
  });

  it('drops the sphinx, then the letters, as the terminal gets narrower, and never draws past its edge', () => {
    for (const columns of [30, 50, 60, 70, 80]) {
      const lines = bannerLines(info, columns);
      assert.ok(lines.every((l) => visibleWidth(l) <= columns), `${columns}: ${plain(lines).join('\n')}`);
    }
    assert.doesNotMatch(plain(bannerLines(info, 64)).join('\n'), /▄▀▀▀▄/);
    assert.deepEqual(plain(bannerLines(info, 40)), ['▶ Par ou ímpar', 'C# · .NET SDK 11.0.100']);
  });

  it('cuts a long title with an ellipsis instead of breaking the box', () => {
    const lines = bannerLines({ ...info, title: 'A'.repeat(200) }, 120);
    assert.ok(lines.every((l) => visibleWidth(l) === 72));
    assert.ok(plain(lines).some((l) => /A…/.test(l)));
  });

  it('writes durations in the student\'s language', () => {
    setLanguage('en');
    assert.equal(seconds(2140), '2.1 s');
    assert.equal(seconds(42), '0.04 s');
    setLanguage('pt-br');
    assert.equal(seconds(2140), '2,1 s');
    setLanguage('en');
  });
});
