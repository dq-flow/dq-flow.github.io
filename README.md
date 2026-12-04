# DQ-Flow

Project website for **DQ-Flow: Depth-Supervised Query Flow Matching for Humanoid Whole-Body Loco-Manipulation**.

Xinyi Liao, Yibo Wang, Hongyi Chen, Kairan Yao, Jincheng Fu, Xiaoyu Ren, and Xueyun Wang.

Beihang University · Phybot Technology Co., Ltd, China

## Local preview

```bash
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. No dependencies or build step are required.

## GitHub Pages

The repository is intended to be named `dq-flow.github.io` under the `dq-flow` organization. Enable **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included workflow publishes `dist/` whenever `main` is updated, or when run manually. The target website URL is `https://dq-flow.github.io/`.

The workflow follows the [official GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). It sets the social preview image URL using the actual Pages deployment configuration. All content paths support both the organization site root and project subpaths.

## Update content

- `dist/index.html`: paper information, method, tasks, and results.
- `dist/styles.css`: responsive layout and styling.
- `dist/script.js`: video behavior, navigation, and citation copying.
- `dist/site-config.js`: paper, code, and video links.
- `dist/assets/videos/cover.mp4`: project cover, muted loop.
- `dist/assets/videos/framework.mp4`: framework introduction.
- `dist/assets/videos/teleoperation.mp4`: data collection.
- `dist/assets/videos/tasks.mp4`: real-robot task demonstrations.

Replace media using the same filenames, or update both the configuration and HTML paths. Poster images are stored beside the videos. The paper is available at https://arxiv.org/abs/2612.01427, and the Paper button opens its PDF. The research code link remains marked as coming soon until supplied.

This repository contains the project website and media, not the policy implementation. The research code link should only be enabled when that code is available.

Layout inspired by the [Humanoid Badminton project page](https://humanoid-badminton.github.io/Humanoid-Whole-Body-Badminton-via-Multi-Stage-Reinforcement-Learning/). Figures and videos are supplied by the project authors.
