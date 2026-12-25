# Ingrandisce un'immagine x2 con Real-ESRGAN (CPU, a tasselli per contenere la memoria).
# Uso: python3 upscale.py <modello.pth> <ingresso> <uscita>
import sys, time, torch, numpy as np
from PIL import Image
from spandrel import ModelLoader
torch.set_num_threads(4)
model = ModelLoader().load_from_file(sys.argv[1]).eval()
img = Image.open(sys.argv[2]).convert('RGB')
x = torch.from_numpy(np.array(img)).permute(2, 0, 1).float().div(255).unsqueeze(0)
t = time.time(); tile = 256; pad = 16; s = model.scale
_, _, H, W = x.shape; out = torch.zeros(1, 3, H * s, W * s)
with torch.inference_mode():
    for y0 in range(0, H, tile):
        for x0 in range(0, W, tile):
            ya, xa = max(y0 - pad, 0), max(x0 - pad, 0); yb, xb = min(y0 + tile + pad, H), min(x0 + tile + pad, W)
            o = model(x[:, :, ya:yb, xa:xb])
            oy, ox = (y0 - ya) * s, (x0 - xa) * s; h, w = (min(y0 + tile, H) - y0) * s, (min(x0 + tile, W) - x0) * s
            out[:, :, y0 * s:y0 * s + h, x0 * s:x0 * s + w] = o[:, :, oy:oy + h, ox:ox + w]
res = (out.squeeze(0).clamp(0, 1).permute(1, 2, 0).numpy() * 255).round().astype('uint8')
Image.fromarray(res).save(sys.argv[3], quality=86)
print(f'{W}x{H} -> {W*s}x{H*s} in {time.time()-t:.0f}s')
