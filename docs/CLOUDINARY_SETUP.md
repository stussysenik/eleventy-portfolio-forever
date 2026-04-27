# Quick Cloudinary Setup (2 minutes)

## Can I have multiple projects on the free tier?

**Yes.** Cloudinary's free tier is **per account**, not per project. One account can have unlimited "cloud names" (projects), and they all share the same pool:

| Quota | Free Tier |
|-------|-----------|
| Storage | 25 GB total across all projects |
| Bandwidth | 25 GB / month across all projects |
| Transformations | 3,000 / month across all projects |
| Video | Included |

So your portfolio site, side projects, experiments, and client work can all live under the same account. Only if you collectively hit 25GB storage or bandwidth would you need to upgrade.

---

## Activate Cloudinary for this site

### Step 1: Get your credentials (30 seconds)

1. Sign up at [cloudinary.com](https://cloudinary.com) (free, no credit card)
2. Go to your [dashboard](https://console.cloudinary.com)
3. You'll see two values at the top:
   - **Cloud name** (e.g. `dx1a2b3c4`)
   - **API Key** (e.g. `123456789012345`)

### Step 2: Plug them into the CMS config (30 seconds)

Open `admin/config.yml` and replace the placeholders:

```yaml
media_library:
  name: cloudinary
  config:
    cloud_name: dx1a2b3c4      # <-- your real cloud name
    api_key: 123456789012345   # <-- your real API key
```

That's it. The API Key is **public** — it's safe to commit to git. The API Secret stays in your Cloudinary dashboard and is never needed here.

### Step 3: Deploy (1 minute)

```bash
# commit and push — Vercel auto-deploys
git add admin/config.yml
git commit -m "activate Cloudinary media hosting"
git push
```

### Step 4: Use it

1. Go to `/admin`
2. Create or edit a blog post
3. Click the **image** or **video** button in the editor
4. Cloudinary's upload widget opens — drag, drop, done
5. The optimized CDN URL is inserted automatically

---

## What you get

- **Images**: Auto WebP/AVIF, responsive sizing, lazy loading, compression
- **Video**: HLS adaptive streaming, automatic transcoding, thumbnails
- **CDN**: Global edge delivery — fast anywhere in the world
- **Transformations**: Resize, crop, add text overlays, filters via URL params
- **No repo bloat**: Files live on Cloudinary, not in your Git repo

---

## What if I don't activate Cloudinary?

The CMS falls back to committing files directly to the repo at `assets/uploads/`. This works fine for a few small images, but:
- Your repo grows with every image
- No automatic optimization
- No CDN — served from Vercel's edge
- Video files will bloat the repo quickly

**Recommendation**: Activate Cloudinary. It's free, takes 2 minutes, and makes media handling invisible.
