import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

# Output path sits alongside the script for easy discovery.
output_path = Path(__file__).resolve().with_name("nano_banana.png")

WIDTH, HEIGHT = 768, 768
BACKGROUND = (12, 17, 38)
BANANA_YELLOW = (248, 215, 70)
BANANA_SHADOW = (188, 160, 40)
BANANA_HIGHLIGHT = (255, 240, 135)
STEM_BROWN = (85, 60, 25)
NANO_GLOW = (121, 219, 255)
SOLDER_GREEN = (38, 167, 105)
TRACE_GOLD = (240, 180, 60)

img = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
draw = ImageDraw.Draw(img)

# Soft glow behind the banana.
for radius, alpha in [(220, 64), (300, 32), (380, 16)]:
    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse(
        [WIDTH // 2 - radius, HEIGHT // 2 - radius,
         WIDTH // 2 + radius, HEIGHT // 2 + radius],
        fill=(NANO_GLOW[0], NANO_GLOW[1], NANO_GLOW[2], alpha),
    )
    img = Image.alpha_composite(img.convert("RGBA"), glow)

img = img.convert("RGB")
draw = ImageDraw.Draw(img)

# Banana body.
banana_bbox_outer = (210, 200, 570, 620)
banana_bbox_inner = (260, 220, 530, 600)
draw.pieslice(banana_bbox_outer, start=212, end=340, fill=BANANA_YELLOW)
draw.pieslice(banana_bbox_inner, start=212, end=340, fill=BACKGROUND)

# Blend the banana edge for depth.
border = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
border_draw = ImageDraw.Draw(border)
border_draw.pieslice(banana_bbox_outer, start=212, end=340, fill=BANANA_SHADOW)
border_draw.pieslice(
    (banana_bbox_outer[0]+10, banana_bbox_outer[1]+10, banana_bbox_outer[2]-10, banana_bbox_outer[3]-10),
    start=212,
    end=340,
    fill=(0, 0, 0, 0),
)
img = Image.alpha_composite(img.convert("RGBA"), border.filter(ImageFilter.GaussianBlur(4)))

# Reapply yellow fill so the blur becomes a rim shadow.
img = img.convert("RGB")
draw = ImageDraw.Draw(img)
draw.pieslice(banana_bbox_outer, start=212, end=340, fill=BANANA_YELLOW)

# Highlight on banana.
draw.pieslice((305, 300, 540, 580), start=220, end=320, fill=BANANA_HIGHLIGHT)

# Banana stem.
stem_bbox = (540, 360, 600, 430)
draw.polygon([
    (540, 370),
    (585, 360),
    (600, 410),
    (560, 420),
], fill=STEM_BROWN)

# Stylized nano module anchored to the banana.
module = Image.new("RGBA", (240, 160), (0, 0, 0, 0))
module_draw = ImageDraw.Draw(module)
module_draw.rounded_rectangle([0, 0, 240, 160], radius=28, fill=SOLDER_GREEN)
module_draw.rounded_rectangle([12, 12, 228, 148], radius=22, outline=NANO_GLOW, width=6)

# Matrix of trace lines.
for offset in range(24, 220, 34):
    module_draw.line([(offset, 40), (offset, 120)], fill=TRACE_GOLD, width=4)
module_draw.rectangle([88, 58, 152, 102], fill=NANO_GLOW)

# Small indicator LEDs.
for idx, color in enumerate([(52, 235, 141), (255, 92, 92), (82, 143, 255)]):
    cx = 34 + idx * 36
    module_draw.ellipse([cx - 10, 116, cx + 10, 136], fill=color)

module = module.filter(ImageFilter.GaussianBlur(0.6))

module_pos = (260, 420)
img.paste(module, module_pos, module)

# Cable connection to banana.
draw.line([(module_pos[0] + 240, module_pos[1] + 80), (480, 470)], fill=NANO_GLOW, width=8)
draw.line([(module_pos[0] + 240, module_pos[1] + 80), (495, 440)], fill=NANO_GLOW, width=4)

# Add playful text label.
label = "nano banana"
try:
    font = ImageFont.truetype("Arial.ttf", 56)
except OSError:
    font = ImageFont.load_default()
text_bbox = draw.textbbox((0, 0), label, font=font)
text_width = text_bbox[2] - text_bbox[0]
text_position = ((WIDTH - text_width) // 2, 620)
draw.text(text_position, label, fill=NANO_GLOW, font=font)

img.save(output_path)
print(f"Saved {output_path}")
