# promptparady · 提示词乐园

[中文作品索引](https://shenzh21.github.io/promptparady/?lang=zh) · [English collection](https://shenzh21.github.io/promptparady/?lang=en)

[完整游戏制作](https://shenzh21.github.io/promptparady/?lang=zh&category=full-games#catalog) · [游戏素材与系统](https://shenzh21.github.io/promptparady/?lang=zh&category=game-assets#catalog) · [All game projects](https://shenzh21.github.io/promptparady/?lang=en&category=games#catalog) · [工程制造](https://shenzh21.github.io/promptparady/?lang=zh&category=engineering#catalog)

一个以成品为依据的开放提示词索引。每组档案并列作者公开的提示词或工作流、对应成品、具体的入选理由，以及原材料的许可和版本。第三方成品和模型可能适用各自的条款。

A bilingual collection of openly licensed prompts and workflows paired with their published outputs. Each case links the original materials and their terms and describes what to look for in the result. Media and model weights can carry their own terms.

## Browse locally

Run `python -m http.server 8000` in this directory and open `http://localhost:8000/`. The site uses plain HTML, CSS and JavaScript and is served from the root of the main branch on GitHub Pages.

## Discovery and review

The candidate pool is a dated snapshot. To rebuild it with an authenticated GitHub CLI, run `python tools/discover.py --as-of YYYY-MM-DD --pairs`, replacing the date with the review date. Automated scores order the review queue. The published collection is edited separately in `catalog.js` and `languages.js`.

Each case links its upstream license. Local license notices accompanying previews are in `assets/licenses/`. CADAM covers are resized still frames from the linked orbit animations. The home page links to full games and to assets and systems separately. The earlier games URL opens both collections together. SpriteCook previews arrange the linked CC0 images on a common background. Waveform and spectrogram covers were calculated from the linked recordings. Selected game covers use screenshots from play sessions.
