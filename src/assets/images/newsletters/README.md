# Newsletter / Blog Photos Naming Guide

Each newsletter article has its own folder under `src/assets/images/newsletters/` named to match the article's `slug` (`YYYY-MM-DD-short-slug`):

```
src/assets/images/newsletters/
  2026-12-10-demonstration-farm/
    story.jpg        <- Compulsory cover / story photo
    gallery-1.jpg    <- Optional gallery photos (gallery-1, gallery-2, ...)
    gallery-2.jpg
```

## Rules
1. Create a folder matching the article `slug`, e.g. `2026-12-10-demonstration-farm`.
2. Put the compulsory cover photo inside as `story.jpg` (or `.png` / `.webp`).
3. Put any optional gallery photos inside as `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`, etc.
4. Reference them in the matching file under `src/app/data/newsletters/<slug>.ts`.
