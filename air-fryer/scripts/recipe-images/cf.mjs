// Chiamata a Cloudflare Workers AI (FLUX.2 [klein]) con riferimenti immagine.
// Il token lo aggiunge il proxy della sessione (lanciare con NODE_USE_ENV_PROXY=1).
import sharp from 'sharp';

export const MODELS = {
  '4b': '@cf/black-forest-labs/flux-2-klein-4b', // ~110 neuroni a immagine: bozze e scene semplici
  '9b': '@cf/black-forest-labs/flux-2-klein-9b', // ~1.300 neuroni: mani, consistenze, immagini finali
};

// Il 9B accetta riferimenti più piccoli di 512x512.
const refBuffer = async (file, model) => sharp(file).resize(model === '9b' ? 496 : 512, model === '9b' ? 496 : 512, { fit: 'inside' }).png().toBuffer();

export async function generateImage({ prompt, refs = [], model = '4b', seed = 1234, width = 1024, height = 848 }) {
  const form = new FormData();
  form.append('prompt', prompt);
  form.append('width', String(width));
  form.append('height', String(height));
  form.append('seed', String(seed));
  for (const [k, file] of refs.slice(0, 4).entries()) {
    form.append(`input_image_${k}`, new Blob([await refBuffer(file, model)], { type: 'image/png' }), `ref_${k}.png`);
  }
  // Fino a 4 tentativi sugli errori temporanei (5xx); quota gratuita esaurita: stop.
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai/run/${MODELS[model]}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.CF_API_TOKEN || 'proxy-injected'}` },
      body: form,
    });
    if (res.ok) {
      if ((res.headers.get('content-type') || '').startsWith('image/')) return Buffer.from(await res.arrayBuffer());
      const body = await res.json();
      if (!body?.result?.image) throw new Error(`Risposta senza immagine: ${JSON.stringify(body).slice(0, 300)}`);
      return Buffer.from(body.result.image, 'base64');
    }
    const text = (await res.text()).slice(0, 400);
    if (res.status === 429 || /quota|neurons|daily/i.test(text)) throw new Error(`Quota Cloudflare esaurita per oggi (riprende alle 00:00 UTC): ${text}`);
    if (res.status < 500 || attempt === 4) throw new Error(`Cloudflare ${res.status}: ${text}`);
    console.log(`errore ${res.status}, nuovo tentativo ${attempt + 1}/4`);
    await new Promise((r) => setTimeout(r, 4000 * attempt));
  }
}
