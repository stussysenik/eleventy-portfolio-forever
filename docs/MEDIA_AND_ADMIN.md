# Admin CMS & Media Hosting Guide

How the browser-based editor works, how to verify it, and how to handle images and video without bloating the repo or adding complexity.

---

## /admin — Browser-Based Editing

### How it works (no Netlify involved)

The CMS at `/admin` uses **[Decap CMS](https://decapcms.org/)** with a **custom OAuth proxy** hosted on your own Vercel domain:

```
You  →  /admin  →  Click "Login with GitHub"
  →  /api/auth  →  GitHub OAuth  →  /api/callback
  →  Token returned to Decap  →  You see the CMS dashboard
```

Two tiny serverless functions in `api/` handle the handshake:
- `api/auth.js` — redirects you to GitHub's OAuth page
- `api/callback.js` — exchanges the temporary code for an access token

**Your GitHub OAuth app is actually used.** The Client ID from `.env.local` is read by these functions at runtime. No external services. No Netlify URLs.

### Required environment variables

In your **Vercel dashboard** (`Project Settings > Environment Variables`), add:

| Variable | Value | Source |
|----------|-------|--------|
| `GITHUB_OAUTH_CLIENT_ID` | `Ov23liRME0uxIoTGUF76` | Your `.env.local` file |
| `GITHUB_OAUTH_CLIENT_SECRET` | `••••••••` | Your GitHub OAuth app settings page |

**Where to find the Client Secret:**
1. Go to [GitHub Settings → Developer settings → OAuth Apps](https://github.com/settings/developers)
2. Click your "Portfolio CMS" app
3. Click **"Generate a new client secret"**
4. Copy it immediately (GitHub only shows it once)
5. Paste it into Vercel's environment variables

### Verification checklist

After deploying:

1. Visit `https://eleventy-portfolio-forever.vercel.app/admin`
2. Click **"Login with GitHub"**
3. Authorize the app if prompted
4. You should see the Decap CMS dashboard with two sections:
   - **Blog** — create and edit posts
   - **Pages** — edit About, Contact, Works, Blog Index
5. Create a test post, save it as a draft
6. Check your GitHub repo — you should see a new branch `cms/...` with the draft

If you get stuck on the login screen, check Vercel's function logs (`Deployments > Latest > Functions`). The most common issue is a missing or incorrect `GITHUB_OAUTH_CLIENT_SECRET`.

---

## Media Hosting — Images & Video

### The default behavior (repo commits)

Out of the box, Decap CMS commits uploaded files directly to your Git repo at `assets/uploads/`. This works for small images but has downsides:

- **Repo bloat** — every image version-controlled forever
- **No CDN** — served from Vercel's edge, not optimized
- **No transforms** — no automatic resizing, format conversion, or compression
- **Slow for video** — Git is not designed for large binary files

### Recommended: Cloudinary (free tier)

**Cloudinary** is the fastest one-stop solution for both images and video. Generous free tier:

| Limit | Free Tier |
|-------|-----------|
| Storage | 25 GB |
| Bandwidth | 25 GB / month |
| Transformations | 3,000 / month |
| Video | Included (transcoding, adaptive streaming) |

**Why Cloudinary over other options:**
- One service handles images AND video
- Built-in Decap CMS integration (upload from the CMS UI)
- Automatic optimization (WebP/AVIF, responsive sizing)
- No client_secret or server code needed — just a public `cloud_name` and `api_key`
- URLs are permanent and CDN-backed

**Setup:**
1. Sign up at [cloudinary.com](https://cloudinary.com) (free, no credit card)
2. From your dashboard, copy:
   - **Cloud name** (e.g. `dx1a2b3c4`)
   - **API Key** (a long number)
3. In `admin/config.yml`, uncomment the `media_library` block and fill in your values:
   ```yaml
   media_library:
     name: cloudinary
     config:
       cloud_name: dx1a2b3c4
       api_key: 123456789012345
   ```
4. Commit and deploy
5. Now when you click the image button in Decap, you get Cloudinary's upload widget

### Why NOT Git LFS

Git LFS (Large File Storage) seems like the "Git-native" solution, but it's the wrong tool for a website:

| Problem | Explanation |
|---------|-------------|
| **Bandwidth limits** | GitHub LFS free tier is 1 GB bandwidth/month. One popular post with a few images can blow through that. |
| **No CDN** | LFS files are served from GitHub's servers, not a global CDN. Slow for visitors worldwide. |
| **No transforms** | You get the raw file. No automatic WebP conversion, no responsive srcsets. |
| **Build friction** | Vercel/Netlify have to pull LFS objects during build. Adds time and potential failure points. |
| **Not for video** | Git LFS is miserable for video. Size limits, slow clones, terrible playback. |

Git LFS is for **version-controlling large binaries in development** (design files, game assets, datasets). It is not a media delivery platform.

### Why NOT Mux (for this use case)

Mux is excellent for video — it's what the pros use for streaming. But:

- **Video only** — you'd still need a separate image host
- **Pay-as-you-go** — no true free tier, just $20 credit to start
- **More complex** — requires API tokens, webhook handling, signed URLs for playback
- **Overkill** — unless you're building a video platform, Cloudinary's video handling is more than enough for portfolio embeds

**Use Mux if:** you're doing live streaming, need fine-grained analytics, or are building a product around video.
**Skip Mux if:** you just want to drop a video into a blog post.

### The "embed" shortcut (zero setup)

If you don't want to set up ANY media host, the absolute simplest path for video is:

1. Upload to YouTube or Vimeo
2. In Decap CMS, paste the embed link or iframe into the Markdown body
3. Done

No hosting cost, no bandwidth limits, no setup. The trade-off is branding (YouTube player chrome) and less control. For a personal portfolio, this is often fine.

### Quick comparison table

| Approach | Images | Video | CDN | Free Tier | Setup | Recommended? |
|----------|--------|-------|-----|-----------|-------|-------------|
| **Cloudinary** | ✅ | ✅ | ✅ | 25GB | 5 min | **Yes** |
| **YouTube/Vimeo embed** | ❌ | ✅ | ✅ | Unlimited | 0 min | Video only |
| **Mux** | ❌ | ✅ | ✅ | $20 credit | 30 min | Video power users |
| **Repo commits** | ✅ | ⚠️ | ❌ | Unlimited | 0 min | Small images only |
| **Git LFS** | ✅ | ⚠️ | ❌ | 1GB/mo | 10 min | **No** |

---

## Using the CMS day-to-day

### Creating a blog post

1. Go to `/admin`
2. Click **Blog** → **New Blog**
3. Fill in title, date, body
4. Toggle **Draft** on if you're not ready to publish
5. Click **Save** — Decap commits a draft branch to GitHub
6. When ready, click **Publish** — Decap merges the branch, Vercel rebuilds

### Editorial workflow

With `publish_mode: editorial_workflow`, Decap uses GitHub's pull request flow:
- **Draft** → creates a branch, does NOT rebuild the live site
- **In Review** → still hidden
- **Ready** → publish to merge to `master`, Vercel deploys

This means you can draft posts from your phone on the train and publish when you're back at your desk.

### Adding images to a post

**With Cloudinary configured:**
- Click the image icon in the Decap editor
- Upload or select from your Cloudinary library
- The optimized CDN URL is inserted automatically

**Without Cloudinary (repo fallback):**
- Click the image icon
- File is uploaded to `assets/uploads/`
- URL is `/assets/uploads/filename.jpg`
- The file is committed to the repo

---

## Architecture recap

| Layer | Technology | Why |
|-------|-----------|-----|
| Static site | Eleventy | Markdown → HTML, zero runtime |
| CSS | One file, fluid tokens | No build pipeline |
| CMS | Decap + custom OAuth proxy | Browser editing, no external auth service |
| Media | Cloudinary (recommended) | CDN + transforms + video, generous free tier |
| Hosting | Vercel | Auto-deploy on every commit |

Everything stays static. Everything stays simple. The only "backend" is two 20-line OAuth functions so you can log in to GitHub from the browser.
