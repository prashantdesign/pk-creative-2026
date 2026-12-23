import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'PK Creative: websites and brand design from Ahmedabad, with a client website shown on a laptop and a phone';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default async function OpengraphImage() {
  const image = await readFile(join(process.cwd(), 'src/assets/og.png'));
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': contentType } });
}
