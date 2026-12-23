import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'PK Creative: websites and brand design from Ahmedabad, with notebooks, a T-shirt and a poster designed by the studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default async function OpengraphImage() {
  // Neither this font nor the generator's default has a ₹ glyph, so the price below is written with Rs
  const [art, font] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/og-desk.jpg'), 'base64'),
    readFile(join(process.cwd(), 'src/assets/RedHatDisplay-ExtraBold.ttf')),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#6329ff', color: 'white', fontFamily: 'Display' }}>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '60px 0 60px 64px' }}>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>PK.Creative</div>
          <div style={{ display: 'flex', fontSize: 74, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            Websites and brand design from Ahmedabad
          </div>
          <div style={{ display: 'flex', fontSize: 32 }}>Websites from Rs 10,000</div>
        </div>
        <img src={`data:image/jpeg;base64,${art}`} width={560} height={630} />
      </div>
    ),
    { ...size, fonts: [{ name: 'Display', data: font, weight: 800 }] }
  );
}
