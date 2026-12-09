import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SLIDES, PRESENTERS, SLIDE_10_POINTS, SLIDE_14_DATA } from './deckData';
import { buildCyberTechPptx } from './pptxBuilder';

test('deck has 14 slides in strict presenter order 1 -> 2 -> 3', () => {
  assert.equal(SLIDES.length, 14);
  assert.equal(PRESENTERS.length, 3);

  let prevPresenter = 1;
  for (let i = 0; i < SLIDES.length; i++) {
    const slide = SLIDES[i];
    assert.equal(slide.number, i + 1);
    assert.equal(slide.pageLabel, `${String(i + 1).padStart(2, '0')} / 14`);
    assert.ok(
      slide.presenter >= prevPresenter,
      `Slide ${slide.number} presenter ${slide.presenter} went backwards from ${prevPresenter}`
    );
    prevPresenter = slide.presenter;
    assert.ok(slide.presenterCues.length >= 2);
  }
});

test('CyberBot is elaborated across two consecutive slides (12 and 13)', () => {
  const s12 = SLIDES[11];
  const s13 = SLIDES[12];
  assert.equal(s12.layout, 'cyberbot-split');
  assert.equal(s13.layout, 'cyberbot-split');
  assert.match(s12.title, /CyberBot/i);
  assert.match(s13.title, /CyberBot/i);
  assert.equal(s12.hasImagePlaceholder, true);
  assert.equal(s13.hasImagePlaceholder, true);
});

test('Slide 10 numbering fixes the original 10 -> 05 typo', () => {
  assert.deepEqual(
    SLIDE_10_POINTS.map((p) => p.num),
    ['01', '02', '03', '04', '05']
  );
});

test('Slide 14 preserves all 10 team members and closing text unchanged', () => {
  const allMembers = [...SLIDE_14_DATA.membersCol1, ...SLIDE_14_DATA.membersCol2];
  assert.equal(allMembers.length, 10);
  assert.ok(allMembers.includes('Alexandre Costa Mafra II'));
  assert.ok(allMembers.includes('Isaac Alvez Camelo Pessoa'));
  assert.ok(allMembers.includes('Marcos Matheus Gomes Nerys'));
  assert.match(SLIDE_14_DATA.thanksHeading, /Sesc Casa Amarela/);
  assert.match(SLIDE_14_DATA.thanksHeading, /53 estudantes/);
});

test('buildCyberTechPptx produces a valid PPTX ZIP archive with 14 slides and embedded QR image', async () => {
  const qrPath = path.resolve(process.cwd(), 'public/assets/qr-code-cybertech.png');
  assert.ok(fs.existsSync(qrPath), 'Extracted QR code PNG must exist');
  const qrBase64 = `data:image/png;base64,${fs.readFileSync(qrPath).toString('base64')}`;

  const buffer = await buildCyberTechPptx({ qrImageData: qrBase64 });
  const bytes = new Uint8Array(buffer);
  assert.ok(bytes.byteLength > 25_000, 'PPTX output should be non-trivial size');
  // ZIP magic bytes: 'PK' (0x50, 0x4B)
  assert.equal(bytes[0], 0x50);
  assert.equal(bytes[1], 0x4b);

  // Also check raw archive strings contain slide14.xml and media/
  const text = Buffer.from(bytes).toString('latin1');
  assert.ok(text.includes('ppt/slides/slide1.xml'));
  assert.ok(text.includes('ppt/slides/slide14.xml'));
  assert.ok(text.includes('ppt/media/'));
});
