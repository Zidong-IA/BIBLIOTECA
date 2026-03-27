---
name: fal-upscale
description: "Upscales and enhances image and video resolution using Fal AI APIs. Supports 2x-4x upscaling for JPG, PNG, WebP images and MP4 videos while preserving quality. Use when the user asks to upscale, increase resolution, enhance quality, enlarge images, make images higher res, or improve video quality using AI."
risk: safe
source: "https://github.com/fal-ai-community/skills/blob/main/skills/claude.ai/fal-upscale/SKILL.md"
date_added: "2026-02-27"
---

# Fal Upscale

Upscales images and videos to higher resolutions using Fal AI's inference APIs. Supports multiple upscaling models and scale factors.

## When to Use

Use when the user asks to:
- Upscale or enlarge an image without losing quality
- Increase resolution of photos or screenshots
- Enhance video quality or resolution
- Make images higher resolution for print or display
- Improve low-resolution media using AI

## Workflow

1. **Validate input** — Confirm the file exists and check format (JPG, PNG, WebP for images; MP4 for video)
2. **Select model and scale** — Choose upscaling model and factor (2x or 4x) based on input size and desired output
3. **Call Fal API** — Submit the media file for processing
4. **Download result** — Retrieve the upscaled output and save to specified path
5. **Verify output** — Confirm output dimensions match expected scale factor

## API Usage

```python
import fal_client

# Image upscaling (2x)
result = fal_client.subscribe("fal-ai/aura-sr", arguments={
    "image_url": "https://example.com/photo.jpg",
    "upscaling_factor": 2
})
upscaled_url = result["image"]["url"]

# Image upscaling (4x with specific model)
result = fal_client.subscribe("fal-ai/clarity-upscaler", arguments={
    "image_url": "https://example.com/photo.jpg",
    "scale_factor": 4
})
```

```bash
# Using curl
curl -X POST "https://fal.run/fal-ai/aura-sr" \
  -H "Authorization: Key $FAL_KEY" \
  -H "Content-Type: application/json" \
  -d '{"image_url": "https://example.com/photo.jpg", "upscaling_factor": 2}'
```

## Setup

```bash
pip install fal-client
export FAL_KEY="your-api-key"  # Get from https://fal.ai/dashboard/keys
```

## Supported Models

| Model | Best For | Scale Factors |
|-------|----------|---------------|
| `aura-sr` | General image upscaling | 2x, 4x |
| `clarity-upscaler` | Photo enhancement with detail | 2x-4x |
| `creative-upscaler` | Artistic upscaling with generation | 2x-4x |

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `image_url` | string | URL or base64 of input image |
| `upscaling_factor` | int | Scale factor (2 or 4) |
| `output_format` | string | Output format: `png`, `jpeg`, `webp` |

For advanced usage and video upscaling, see the [Fal AI documentation](https://fal.ai/models).
