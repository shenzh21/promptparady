// Paths in the catalog are relative to the cited upstream revision.
// !path opens a raw artifact, ~path opens a source directory.
const projects = {
  "cookbook": {
    "repo": "openai/openai-cookbook",
    "sha": "dfd760b4de0bd175b51ad05b9b5260c36dfea09c",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "OpenAI Cookbook",
    "lastCommitDate": "2026-11-17",
    "lastCommitUrl": "https://github.com/openai/openai-cookbook/commit/dfd760b4de0bd175b51ad05b9b5260c36dfea09c"
  },
  "nano": {
    "repo": "jakubcurik/nano-banana",
    "sha": "5a9f58180193e851e54435e35cd094a29c564baf",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Jakub Čuřík",
    "lastCommitDate": "2026-11-30",
    "lastCommitUrl": "https://github.com/jakubcurik/nano-banana/commit/5a9f58180193e851e54435e35cd094a29c564baf"
  },
  "qwen": {
    "repo": "QwenLM/Qwen-Image",
    "sha": "6b5e1f5cec987d404be5ac6657db3b9aacb56a89",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "Qwen 团队",
    "lastCommitDate": "2026-02-10",
    "lastCommitUrl": "https://github.com/QwenLM/Qwen-Image/commit/6b5e1f5cec987d404be5ac6657db3b9aacb56a89"
  },
  "gem": {
    "repo": "minimaxir/gemimg",
    "sha": "fb24ed05b8900ce7f1e00d92b8a220d2f82aaee7",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Max Woolf",
    "lastCommitDate": "2025-12-05",
    "lastCommitUrl": "https://github.com/minimaxir/gemimg/commit/fb24ed05b8900ce7f1e00d92b8a220d2f82aaee7"
  },
  "chatdev": {
    "repo": "OpenBMB/ChatDev",
    "sha": "464a681ba7bda869db97a50c5fa707c9a0fb57a0",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "OpenBMB",
    "lastCommitDate": "2026-10-30",
    "lastCommitUrl": "https://github.com/OpenBMB/ChatDev/commit/464a681ba7bda869db97a50c5fa707c9a0fb57a0"
  },
  "comic": {
    "repo": "wenn-id/comicsol",
    "sha": "dfbf3eb801bbdc4e2335f698be9cca458449c867",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "wenn-id",
    "lastCommitDate": "2026-11-25",
    "lastCommitUrl": "https://github.com/wenn-id/comicsol/commit/dfbf3eb801bbdc4e2335f698be9cca458449c867"
  },
  "poster": {
    "repo": "Any2Poster/Any2Poster",
    "sha": "0a87884778263140fb83a09180edf31b59679635",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Any2Poster",
    "lastCommitDate": "2026-06-03",
    "lastCommitUrl": "https://github.com/Any2Poster/Any2Poster/commit/0a87884778263140fb83a09180edf31b59679635"
  },
  "sora": {
    "repo": "hpcaitech/Open-Sora",
    "sha": "d7518daba7fff1b95d491b475f5afa6528cf4f02",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "HPC-AI Tech",
    "lastCommitDate": "2026-04-09",
    "lastCommitUrl": "https://github.com/hpcaitech/Open-Sora/commit/7ad6a96a135feb81f755c84fb391818718f6beb2"
  },
  "ink": {
    "repo": "ianb/intra-game",
    "sha": "b7ecb9031058c651d366b4ad68f524ccba9bbe4b",
    "license": "GPL-3.0",
    "licenseFile": "LICENSE",
    "author": "Ian Bicking",
    "lastCommitDate": "2026-11-04",
    "lastCommitUrl": "https://github.com/ianb/intra-game/commit/bd9a9e99c5f975a888309eb6967e2c0523d91ee9"
  },
  "fugue": {
    "repo": "sara-fish/llm-musical-self-expression",
    "sha": "447117356335605f6a29d0d408d0a9bff148d9f7",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Sara Fish",
    "lastCommitDate": "2026-02-25",
    "lastCommitUrl": "https://github.com/sara-fish/llm-musical-self-expression/commit/447117356335605f6a29d0d408d0a9bff148d9f7"
  },
  "black-forest-labs--flux2": {
    "repo": "black-forest-labs/flux2",
    "sha": "50fe5162777813d869182b139e83b10743caef15",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE.md",
    "author": "Black Forest Labs",
    "lastCommitDate": "2026-03-12",
    "lastCommitUrl": "https://github.com/black-forest-labs/flux2/commit/50fe5162777813d869182b139e83b10743caef15"
  },
  "stepfun-ai--step1x-edit": {
    "repo": "stepfun-ai/Step1X-Edit",
    "sha": "4cca05dfcd6c32dc810d0b4db84c2bf0682a5aeb",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "StepFun",
    "lastCommitDate": "2026-04-29",
    "lastCommitUrl": "https://github.com/stepfun-ai/Step1X-Edit/commit/4cca05dfcd6c32dc810d0b4db84c2bf0682a5aeb"
  },
  "comfy-org--workflow_templates": {
    "repo": "Comfy-Org/workflow_templates",
    "sha": "62cb4f85d34b0656b5c6a8ee1c2ea644ca44b2a2",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Comfy-Org",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/Comfy-Org/workflow_templates/commit/62cb4f85d34b0656b5c6a8ee1c2ea644ca44b2a2"
  },
  "huggingface--diffusers": {
    "repo": "huggingface/diffusers",
    "sha": "04b62f96b5654d5410ffd243da81e6ea3965b757",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "Hugging Face",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/huggingface/diffusers/commit/fdb167da1fcff24dcab474609efaf62011dabfdb"
  },
  "google-gemini--cookbook": {
    "repo": "google-gemini/cookbook",
    "sha": "e3162f215d01a6fffed68bc4cf499e533c18da7d",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "Google Gemini Cookbook",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/google-gemini/cookbook/commit/ceba71ca56b89f998e76bb54bc67dcf35d064dc7"
  },
  "google-deepmind--alphageometry": {
    "repo": "google-deepmind/alphageometry",
    "sha": "6777cb586cbb46beed28db12dc72c69770b68337",
    "license": "CC BY 4.0",
    "licenseFile": "README.md#L423-L434",
    "author": "Google DeepMind",
    "lastCommitDate": "2026-01-05",
    "lastCommitUrl": "https://github.com/google-deepmind/alphageometry/commit/6777cb586cbb46beed28db12dc72c69770b68337"
  },
  "algorithmicsuperintelligence--openevolve": {
    "repo": "algorithmicsuperintelligence/openevolve",
    "sha": "efd8d31f8b1047acdbcf65cd7784930ad4cda202",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "OpenEvolve · yyh-sjtu",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/algorithmicsuperintelligence/openevolve/commit/efd8d31f8b1047acdbcf65cd7784930ad4cda202"
  },
  "bytedance--deer-flow": {
    "repo": "bytedance/deer-flow",
    "sha": "5c3899a6f4d172d7fd471931c244e1e865306c35",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "ByteDance · DeerFlow",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/bytedance/deer-flow/commit/5c3899a6f4d172d7fd471931c244e1e865306c35"
  },
  "dwzhu-pku--paperbanana": {
    "repo": "dwzhu-pku/PaperBanana",
    "sha": "9ceea039be86dd40294361856a4b7bf097d9e2b7",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "PaperBanana team",
    "lastCommitDate": "2026-11-12",
    "lastCommitUrl": "https://github.com/dwzhu-pku/PaperBanana/commit/9ceea039be86dd40294361856a4b7bf097d9e2b7"
  },
  "mistralai--cookbook": {
    "repo": "mistralai/cookbook",
    "sha": "76f0c6790b70d7886b23bce9531d595b87ddd84e",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Mistral AI",
    "lastCommitDate": "2026-11-30",
    "lastCommitUrl": "https://github.com/mistralai/cookbook/commit/76f0c6790b70d7886b23bce9531d595b87ddd84e"
  },
  "anthropics--claude-cookbooks": {
    "repo": "anthropics/claude-cookbooks",
    "sha": "8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Anthropic",
    "lastCommitDate": "2026-11-21",
    "lastCommitUrl": "https://github.com/anthropics/claude-cookbooks/commit/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3"
  },
  "huggingface--cookbook": {
    "repo": "huggingface/cookbook",
    "sha": "b23df069425fe24cd9a38f8a86c5cb9e163917a0",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "Sergio Paniego · Hugging Face",
    "lastCommitDate": "2026-10-06",
    "lastCommitUrl": "https://github.com/huggingface/cookbook/commit/b23df069425fe24cd9a38f8a86c5cb9e163917a0"
  },
  "googlecloudplatform--generative-ai": {
    "repo": "GoogleCloudPlatform/generative-ai",
    "sha": "0daaee75417221d0e0d8b3150238bd8cf3237a3f",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "author": "Laurent Picard",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/GoogleCloudPlatform/generative-ai/commit/0daaee75417221d0e0d8b3150238bd8cf3237a3f"
  },
  "op7418--guizang-game-skill": {
    "repo": "op7418/guizang-game-skill",
    "sha": "6001e56e1eaa60be49e5aa4ef81d08b746a1b4e2",
    "license": "AGPL-3.0",
    "licenseFile": "README.md#L138-L141",
    "author": "歸藏 / Guizang",
    "lastCommitDate": "2026-11-12",
    "lastCommitUrl": "https://github.com/op7418/guizang-game-skill/commit/6001e56e1eaa60be49e5aa4ef81d08b746a1b4e2"
  },
  "yaoderek--littlecity.io": {
    "repo": "yaoderek/littlecity.io",
    "sha": "b8fa39b5779db8dd8d6b21bc5f3175aff5e144a4",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Derek Yao · Nano-AI",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/yaoderek/littlecity.io/commit/b8fa39b5779db8dd8d6b21bc5f3175aff5e144a4"
  },
  "wquguru--fable52-fps-repro": {
    "repo": "wquguru/fable52-fps-repro",
    "sha": "a7e1df3ce32eb2bb05e23ae457fe5fe2bffab961",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "wquguru",
    "lastCommitDate": "2026-11-11",
    "lastCommitUrl": "https://github.com/wquguru/fable52-fps-repro/commit/a7e1df3ce32eb2bb05e23ae457fe5fe2bffab961"
  },
  "pixijs--open-games": {
    "repo": "pixijs/open-games",
    "sha": "cf9a69b4cdca926f1794cf582b5451eca6b93fc0",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "PixiJS",
    "lastCommitDate": "2026-11-27",
    "lastCommitUrl": "https://github.com/pixijs/open-games/commit/cf9a69b4cdca926f1794cf582b5451eca6b93fc0"
  },
  "adam-cad--cadam": {
    "repo": "Adam-CAD/CADAM",
    "sha": "03323af4a2b7bad6cd460fd4193a4ce5a8654ffd",
    "license": "GPL-3.0",
    "licenseFile": "LICENSE",
    "author": "Adam CAD",
    "lastCommitDate": "2026-11-27",
    "lastCommitUrl": "https://github.com/Adam-CAD/CADAM/commit/03323af4a2b7bad6cd460fd4193a4ce5a8654ffd"
  },
  "0xmariowu--cloudkeep": {
    "repo": "0xmariowu/cloudkeep",
    "sha": "b28406d581bfbc3c905c200e552b669f4dd02a15",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-09-15",
    "lastCommitUrl": "https://github.com/0xmariowu/cloudkeep/commit/b28406d581bfbc3c905c200e552b669f4dd02a15",
    "author": "0xmariowu"
  },
  "dfarm6--origin-16bit-arpg": {
    "repo": "DFarm6/origin-16bit-arpg",
    "sha": "1e11bd3faee664160faa6b2e6bd440fa7304b603",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-08-13",
    "lastCommitUrl": "https://github.com/DFarm6/origin-16bit-arpg/commit/1e11bd3faee664160faa6b2e6bd440fa7304b603",
    "author": "DFarm6"
  },
  "ethannyakabuski--beacon-breakwater": {
    "repo": "EthannYakabuski/beacon-breakwater",
    "sha": "ce6db099d272620d3e9399058991a0fe64a347f5",
    "license": "Apache-2.0",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-15",
    "lastCommitUrl": "https://github.com/EthannYakabuski/beacon-breakwater/commit/ce6db099d272620d3e9399058991a0fe64a347f5",
    "author": "EthannYakabuski"
  },
  "romangalaxys10-spec--neuro-quest": {
    "repo": "romangalaxys10-spec/neuro-quest",
    "sha": "a8135823000e86870ba16d073763933529d4f746",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-08-12",
    "lastCommitUrl": "https://github.com/romangalaxys10-spec/neuro-quest/commit/a8135823000e86870ba16d073763933529d4f746",
    "author": "RyzenCode"
  },
  "emollick--brush-and-blade": {
    "repo": "emollick/brush-and-blade",
    "sha": "24b9cbc5262511f22b39951e438f1f445fcd4db3",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-09-16",
    "lastCommitUrl": "https://github.com/emollick/brush-and-blade/commit/24b9cbc5262511f22b39951e438f1f445fcd4db3",
    "author": "emollick"
  },
  "opengameapp--opengame-showcases": {
    "repo": "opengameapp/OpenGame-showcases",
    "sha": "149bee0f2eb27f2434616780d1a80b2cad82c54d",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-10-18",
    "lastCommitUrl": "https://github.com/opengameapp/OpenGame-showcases/commit/149bee0f2eb27f2434616780d1a80b2cad82c54d",
    "author": "opengameapp"
  },
  "lings520--ai-html-games": {
    "repo": "lings520/ai-html-games",
    "sha": "26ea7682deaf451eebd9c7e937eb7609f2a4c14d",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-29",
    "lastCommitUrl": "https://github.com/lings520/ai-html-games/commit/26ea7682deaf451eebd9c7e937eb7609f2a4c14d",
    "author": "lings520"
  },
  "kasperzackgames--chatgpt-pixel-effects": {
    "repo": "kasperzackgames/chatgpt-pixel-effects",
    "sha": "fafc131a74cfe1bdf5e37a1d6332006234424963",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-23",
    "lastCommitUrl": "https://github.com/kasperzackgames/chatgpt-pixel-effects/commit/fafc131a74cfe1bdf5e37a1d6332006234424963",
    "author": "kasperzackgames"
  },
  "mumit--in-browser-model": {
    "repo": "mumit/in-browser-model",
    "sha": "0715150a4d645895276dc717315aa9ce2b7e842d",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-12-01",
    "lastCommitUrl": "https://github.com/mumit/in-browser-model/commit/0715150a4d645895276dc717315aa9ce2b7e842d",
    "author": "Mumit Khan"
  },
  "fexx301--levelproof": {
    "repo": "fexx301/levelproof",
    "sha": "f40b7574c6c9f988cdc0e064660ab06c35f790da",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-05",
    "lastCommitUrl": "https://github.com/fexx301/levelproof/commit/f40b7574c6c9f988cdc0e064660ab06c35f790da",
    "author": "fexx301"
  },
  "leehongji--last-light-arcade": {
    "repo": "LeeHongji/last-light-arcade",
    "sha": "2ad9ac50341ee8f0bf1e1ab7b77e2bf4d0cda32d",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-21",
    "lastCommitUrl": "https://github.com/LeeHongji/last-light-arcade/commit/2ad9ac50341ee8f0bf1e1ab7b77e2bf4d0cda32d",
    "author": "LeeHongji"
  },
  "dubsopenhub--skysprout": {
    "repo": "DUBSOpenHub/skysprout",
    "sha": "8c0484fc4243cc98507173d4b49a5658ff8b960f",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-09-10",
    "lastCommitUrl": "https://github.com/DUBSOpenHub/skysprout/commit/8c0484fc4243cc98507173d4b49a5658ff8b960f",
    "author": "DUBSOpenHub"
  },
  "chojondocho--single-html-game-bench": {
    "repo": "chojondocho/single-html-game-bench",
    "sha": "8aa57810d450bfda5c7e42124256f21c2d371372",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-25",
    "lastCommitUrl": "https://github.com/chojondocho/single-html-game-bench/commit/8aa57810d450bfda5c7e42124256f21c2d371372",
    "author": "chojondocho"
  },
  "christiantracy--local-llm": {
    "repo": "ChristianTracy/local-llm",
    "sha": "3f7c51ce36f7a7431d413032440fd3bb2e210ebe",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-09-21",
    "lastCommitUrl": "https://github.com/ChristianTracy/local-llm/commit/3f7c51ce36f7a7431d413032440fd3bb2e210ebe",
    "author": "ChristianTracy"
  },
  "starknightt--summer-festival": {
    "repo": "StarKnightt/summer-festival",
    "sha": "2a19a0224e3b01e576572fbe0feba8c2b492faf1",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-19",
    "lastCommitUrl": "https://github.com/StarKnightt/summer-festival/commit/2a19a0224e3b01e576572fbe0feba8c2b492faf1",
    "author": "StarKnightt"
  },
  "starknightt--tiny-planet": {
    "repo": "StarKnightt/tiny-planet",
    "sha": "31eca584960dc11a26e4f297756eae30c139788f",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-14",
    "lastCommitUrl": "https://github.com/StarKnightt/tiny-planet/commit/31eca584960dc11a26e4f297756eae30c139788f",
    "author": "StarKnightt"
  },
  "starknightt--summer-cycle-vr": {
    "repo": "StarKnightt/summer-cycle-vr",
    "sha": "eece93a6fb0f1f21fa874d722ed840aaa65159c0",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-18",
    "lastCommitUrl": "https://github.com/StarKnightt/summer-cycle-vr/commit/eece93a6fb0f1f21fa874d722ed840aaa65159c0",
    "author": "StarKnightt"
  },
  "cleak--quasar-saz": {
    "repo": "cleak/quasar-saz",
    "sha": "e56e93ea8c72cbe2ff9f1e754eb68f6829e6ae43",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-02-24",
    "lastCommitUrl": "https://github.com/cleak/quasar-saz/commit/e56e93ea8c72cbe2ff9f1e754eb68f6829e6ae43",
    "author": "cleak"
  },
  "blwfish--kicad-mcp": {
    "repo": "blwfish/kicad-mcp",
    "sha": "0b1a3b76d6653205f9176184b05d56adbcd932b0",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-19",
    "lastCommitUrl": "https://github.com/blwfish/kicad-mcp/commit/0b1a3b76d6653205f9176184b05d56adbcd932b0",
    "author": "blwfish"
  },
  "jonfermin--cadsmith": {
    "repo": "JonFermin/cadsmith",
    "sha": "00c334dd4202116091e2cca75296333757947366",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-10-03",
    "lastCommitUrl": "https://github.com/JonFermin/cadsmith/commit/00c334dd4202116091e2cca75296333757947366",
    "author": "JonFermin"
  },
  "apekshik--anyscene": {
    "repo": "apekshik/anyscene",
    "sha": "88c1daf0b47b122359c357eb502cfc1b960609a5",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-11-04",
    "lastCommitUrl": "https://github.com/apekshik/anyscene/commit/88c1daf0b47b122359c357eb502cfc1b960609a5",
    "author": "Apekshik Panigrahi"
  },
  "joaocarvalho1000--audio-as-code": {
    "repo": "joaoCarvalho1000/audio-as-code",
    "sha": "72d0b8e33c804f9155777a63c4215fcb8e242da5",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "lastCommitDate": "2026-10-31",
    "lastCommitUrl": "https://github.com/joaoCarvalho1000/audio-as-code/commit/72d0b8e33c804f9155777a63c4215fcb8e242da5",
    "author": "João Carvalho · Audio as Code"
  },
  "hanifwdyt--claude-code-game-toolkit": {
    "repo": "hanifwdyt/claude-code-game-toolkit",
    "sha": "e002fdf2aaf16c0d84762b632ec8c2526399b532",
    "author": "hanifwdyt",
    "lastCommitDate": "2026-03-12",
    "lastCommitUrl": "https://github.com/hanifwdyt/claude-code-game-toolkit/commit/e002fdf2aaf16c0d84762b632ec8c2526399b532",
    "license": "MIT",
    "licenseFile": "LICENSE"
  },
  "spritecook--spritecook-free-game-assets": {
    "repo": "SpriteCook/spritecook-free-game-assets",
    "sha": "cd0db67d6f849c8d84e406a436aac76b733a7dba",
    "license": "CC0-1.0",
    "licenseFile": "LICENSE",
    "author": "SpriteCook",
    "lastCommitDate": "2026-05-23",
    "lastCommitUrl": "https://github.com/SpriteCook/spritecook-free-game-assets/commit/cd0db67d6f849c8d84e406a436aac76b733a7dba"
  },
  "pickbitsai--sprite-generator": {
    "repo": "pickbitsai/sprite-generator",
    "sha": "50361cc547e893bd2203c552721402122b580ada",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "pickbitsai",
    "lastCommitDate": "2026-10-14",
    "lastCommitUrl": "https://github.com/pickbitsai/sprite-generator/commit/50361cc547e893bd2203c552721402122b580ada"
  },
  "ginderjeremiah--gameserver": {
    "repo": "ginderjeremiah/GameServer",
    "sha": "55021270f19e53ed7f55d0df5ea4f463c4081266",
    "license": "GPL-3.0",
    "licenseFile": "LICENSE",
    "author": "ginderjeremiah",
    "lastCommitDate": "2026-07-30",
    "lastCommitUrl": "https://github.com/ginderjeremiah/GameServer/commit/55021270f19e53ed7f55d0df5ea4f463c4081266"
  },
  "alanfrigo--pixel-studio": {
    "repo": "alanfrigo/pixel-studio",
    "sha": "cd5a9ca4e07669ab8090c396f50ce6d1d9761a95",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "alanfrigo",
    "lastCommitDate": "2026-11-20",
    "lastCommitUrl": "https://github.com/alanfrigo/pixel-studio/commit/cd5a9ca4e07669ab8090c396f50ce6d1d9761a95"
  },
  "ghostmmmm--comfyui-pixel-art-workflow": {
    "repo": "ghostmmmm/comfyui-pixel-art-workflow",
    "sha": "31cb2995fc90b25178875275673850e8ffb1e2a0",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "ghostmmmm",
    "lastCommitDate": "2026-09-03",
    "lastCommitUrl": "https://github.com/ghostmmmm/comfyui-pixel-art-workflow/commit/31cb2995fc90b25178875275673850e8ffb1e2a0"
  },
  "brunocpf--spritekiln": {
    "repo": "brunocpf/spritekiln",
    "sha": "864d188071ed45e6f673029d2bc7eb918e17edd7",
    "license": "GPL-3.0-only",
    "licenseFile": "LICENSE",
    "author": "brunocpf",
    "lastCommitDate": "2026-10-22",
    "lastCommitUrl": "https://github.com/brunocpf/spritekiln/commit/864d188071ed45e6f673029d2bc7eb918e17edd7"
  },
  "hongyuanc--loom": {
    "repo": "hongyuanc/loom",
    "sha": "dce5a64893ac0b9dafbbf2ac32a41fb3c3672bb9",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Hong Yuan Cao",
    "lastCommitDate": "2026-06-26",
    "lastCommitUrl": "https://github.com/hongyuanc/loom/commit/dce5a64893ac0b9dafbbf2ac32a41fb3c3672bb9"
  },
  "mcpbytes--mcpbytes-pixel-sprite": {
    "repo": "MCPBytes/mcpbytes-pixel-sprite",
    "sha": "f3b87ff289ffe19c1c43f483ba5370b94257a8a9",
    "license": "AGPL-3.0-only",
    "licenseFile": "LICENSE",
    "author": "MCPBytes",
    "lastCommitDate": "2026-10-21",
    "lastCommitUrl": "https://github.com/MCPBytes/mcpbytes-pixel-sprite/commit/f3b87ff289ffe19c1c43f483ba5370b94257a8a9"
  },
  "ar9av--game-exa": {
    "repo": "Ar9av/game-exa",
    "sha": "d3ded23bc60c99e4ff5c5a6de1e5daa569035266",
    "license": "MIT",
    "licenseFile": "LICENSE",
    "author": "Ar9av",
    "lastCommitDate": "2026-09-23",
    "lastCommitUrl": "https://github.com/Ar9av/game-exa/commit/d3ded23bc60c99e4ff5c5a6de1e5daa569035266"
  },
  "starknightt--redrock": {
    "repo": "StarKnightt/redrock",
    "sha": "028846ab4adf44358ce389f7f3a48738fc574f0b",
    "license": "ISC",
    "licenseFile": "README.md#licence",
    "author": "StarKnightt",
    "lastCommitDate": "2026-11-03",
    "lastCommitUrl": "https://github.com/StarKnightt/redrock/commit/028846ab4adf44358ce389f7f3a48738fc574f0b"
  }
};

const works = [
  {
    "id": "fable-mist",
    "project": "op7418--guizang-game-skill",
    "category": "完整游戏制作",
    "title": "雾锁山门：从分层山雾到可玩的仙侠场景",
    "deck": "作者把六小时制作和七轮试玩中留下的方法写成了一份 Skill。",
    "evidence": "实机演示中，草地、山石和雾层有明显的远近关系。游戏可在网页中操作；作者明确保留游戏美术、音频和文字的权利，本站提供原站入口。",
    "process": "SKILL.md 写明了素材、角色动作、试玩和打包的检查点，是作者从这次制作提炼的工作流。",
    "model": "Fable 5.2 · Opus 5.5",
    "cover": "@sim|Mist Gate|GAME / WORKFLOW",
    "prompts": [
      [
        "作者的完整 Skill",
        "SKILL.md"
      ],
      [
        "工作流与游戏的许可边界",
        "README.md#L138-L141"
      ]
    ],
    "results": [
      [
        "试玩《雾锁山门》",
        "https://op7418.github.io/guizang-game-skill/"
      ],
      [
        "作者的实机演示",
        "README.md#L15-L19"
      ]
    ],
    "preview": "!media/shot_combo.jpg"
  },
  {
    "id": "gamebonus-cloudkeep",
    "project": "0xmariowu--cloudkeep",
    "category": "完整游戏制作",
    "title": "Cloudkeep 的空艇与云中生物",
    "deck": "从给云中生物喂食的初稿，追到带捕捉与金币反馈的三维飞行游戏。",
    "evidence": "作者的 44 秒实机导出能直接核对镜头、浮岛间的转向和收集反馈。约第 8、22、36 秒的画面里，右上角金币分别是 77、101 和 118。",
    "process": "作者从原对话恢复出最初的英文提示词，并单独记录后续迭代加入的捕捉、金币与云层效果。演示由游戏引擎按固定步长离线导出。",
    "prompts": [
      [
        "最初的英文提示词",
        "prompts/original.txt"
      ],
      [
        "作者区分初稿与后续修改的说明",
        "prompts/README.md"
      ]
    ],
    "results": [
      [
        "播放 1080p 游戏演示",
        "https://github.com/0xmariowu/cloudkeep/releases/download/v1.0.0/Cloudkeep-1080p60-Share.mp4"
      ],
      [
        "打开固定版本的游戏画面",
        "!art/showcase/Cloudkeep-4K60-Cover.jpg"
      ],
      [
        "核对录像分镜",
        "art/showcase/README-4K60.md"
      ]
    ],
    "cover": "gamebonus-cloudkeep.webp",
    "model": "Codex · Three.js · Blender"
  },
  {
    "id": "split-iso-city-builder",
    "project": "ar9av--game-exa",
    "category": "完整游戏制作",
    "title": "Iso City Builder · 从十字路口开始造城",
    "deck": "在等距格网上铺路、划住宅区，给城市接通水电。路网也决定车流怎样穿过街区。",
    "evidence": "开局只有一栋楼和交叉道路，预算栏显示 5,000。按 V 可以切换水电覆盖层，选住宅工具后，工具栏会亮起每格 5 元的地块。",
    "process": "原稿把分区、道路和建筑生长写成一个目标。设计文件列出路网、需求与公共设施的规则，配套 Skill 解释如何实现。",
    "model": "Game Exa · Canvas 2D",
    "cover": "split-iso-city-builder.webp",
    "prompts": [
      [
        "原始提示词与游戏设计",
        "examples/iso-city-builder/game-state.json"
      ],
      [
        "与该游戏对应的制作工作流",
        "skills/iso-city-builder/SKILL.md"
      ]
    ],
    "results": [
      [
        "作者的实机画面",
        "!examples/screenshots/iso-city-builder.jpg"
      ],
      [
        "完整可运行工程",
        "~examples/iso-city-builder"
      ]
    ]
  },
  {
    "id": "split-hud-spells",
    "project": "ghostmmmm--comfyui-pixel-art-workflow",
    "category": "游戏素材与系统",
    "title": "蓝焰与治疗：背包旁的两个技能键",
    "deck": "64 像素的蓝焰和 100 像素的治疗徽记，在快捷栏尺寸下依然能区分。",
    "evidence": "火焰的白色回旋内芯与治疗十字的环形外框轮廓不同。两张透明 PNG 都内嵌对应的原始提示词和 ComfyUI 节点图。",
    "process": "图标工作流先要求单一、紧凑的技能符号，再去背景、压缩颜色并加一圈黑边。工作流可免费下载；重新运行图像生成节点按服务计费。",
    "model": "GPT Image 2 · ComfyUI",
    "cover": "split-hud-spells.webp",
    "prompts": [
      [
        "图标制作节点图",
        "gpt图标生图64，100，128 .json"
      ],
      [
        "运行与参数说明",
        "README_EN.md#usage"
      ]
    ],
    "results": [
      [
        "蓝焰原图与内嵌提示词",
        "!previews/0001_blue flame magic ability symbol_00001_.png"
      ],
      [
        "治疗原图与内嵌提示词",
        "!previews/0002_green healing ability symbol_00001_.png"
      ]
    ]
  },
  {
    "id": "split-racing-kit",
    "project": "pickbitsai--sprite-generator",
    "category": "游戏素材与系统",
    "title": "俯视赛车的十一件素材",
    "deck": "车头、路标和道具共用一个俯视角，合成后可以直接检查比例。",
    "evidence": "成品图中，蓝色赛车前方有三辆轮廓不同的对手车。锥桶、油桶与加速和护盾道具尺寸更小，最上方的黑白终点带横跨路面。",
    "process": "清单先定下正上方视角，再为每辆车指定朝向，并单独描述直道、弯道、障碍和终点带。作者用同一段演示程序排出赛道。",
    "model": "OpenAI image workflow",
    "cover": "split-racing-kit.webp",
    "prompts": [
      [
        "十一项素材的提示词清单",
        "templates/racing/manifest.json"
      ]
    ],
    "results": [
      [
        "查看赛道合成图",
        "!templates/racing/screenshot.png"
      ],
      [
        "查看素材排布程序",
        "templates/racing/demo.html"
      ]
    ]
  },
  {
    "id": "split-cook-props",
    "project": "spritecook--spritecook-free-game-assets",
    "category": "游戏素材与系统",
    "title": "地牢道具怎样表现「打开」和「损坏」",
    "deck": "同一套俯视角素材为宝箱、木箱和石门交付了可切换的状态。",
    "evidence": "打开宝箱后能看见金币，完好的木箱换成断裂的板条，开门后石拱仍然保留。六张原图各为 256 × 256 像素，可以两两对照。",
    "process": "作者在提示词里列出道具清单，并要求整套风格统一。资产包模式负责一次出一组，透明底方便把物件分别放进场景。",
    "model": "SpriteCook",
    "cover": "split-cook-props.webp",
    "prompts": [
      [
        "原始提示词与生成设置",
        "examples/game-asset-pack/README.md#prompt"
      ]
    ],
    "results": [
      [
        "关闭的宝箱",
        "!examples/game-asset-pack/chest_closed.png"
      ],
      [
        "打开的宝箱",
        "!examples/game-asset-pack/chest_open.png"
      ],
      [
        "对照整套道具",
        "~examples/game-asset-pack"
      ]
    ]
  },
  {
    "id": "cad-01-twisted-hex-vase",
    "category": "工程制造",
    "title": "让六边形沿瓶身扭转",
    "deck": "花瓶从底到口收窄，六条棱沿高度旋转 120°。",
    "evidence": "俯角可以看见开口和内壁。绕模型转动时，六块平面依次从亮面翻成暗面，轮廓仍保持棱角。",
    "process": "作者从英文尺寸描述生成参数化 OpenSCAD，再用同库的渲染脚本生成环绕动图。档案同时链接原始要求、可编辑模型和成品。",
    "model": "CADAM · OpenSCAD",
    "prompts": [
      [
        "英文设计原稿",
        "benchmarks/01-twisted-hex-vase.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕查看成品",
        "!benchmarks/01-twisted-hex-vase.gif"
      ],
      [
        "查看可编辑模型",
        "benchmarks/01-twisted-hex-vase.scad"
      ]
    ],
    "cover": "cad-01-twisted-hex-vase.webp",
    "project": "adam-cad--cadam"
  },
  {
    "id": "docs-walking-memo",
    "category": "文字出版",
    "title": "把散步时的语音备忘写成一篇博客",
    "deck": "一段录音和两篇旧文提供了观点和文风，笔记本保留了完整英文初稿。",
    "evidence": "文章从作者曾经搁置的路线图写起，再回到“被丢弃的想法”如何影响后来的工作。开头的经历和结尾的回扣都可以在保存的正文中读到。",
    "process": "系统指令要求保留写作者的语气。用户指令同时提交散步录音和两篇过去的博客，再生成新文。",
    "model": "Gemini",
    "prompts": [
      [
        "提示词与调用",
        "examples/Voice_memos.ipynb?plain=1#L247-L268"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/examples/Voice_memos.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/Voice_memos.ipynb?plain=1#L284-L309"
      ]
    ],
    "cover": "@reading|Walking thoughts|VOICE MEMO / ESSAY",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "split-ember-isle",
    "project": "ar9av--game-exa",
    "category": "完整游戏制作",
    "title": "Ember Isle · 三颗心出发的像素海岛",
    "deck": "五个区域贯穿海岸、冰雪和火山，角色、斩击和地形都由代码绘制。",
    "evidence": "从主菜单开始后，海滨关显示三颗心、初始剑和击败十个敌人的目标。沙滩边缘、棕榈树和移动生物占用同一套低分辨率像素网格。",
    "process": "作者在公开 Skill 中指定 Ember Isle 为参考实现。美术规则同敌人、关卡、存档和通关检查放在同一份工作流中。",
    "model": "Game Exa · Phaser 3",
    "cover": "split-ember-isle.webp",
    "prompts": [
      [
        "与该游戏对应的制作工作流",
        "skills/pixel-action-adventure/SKILL.md"
      ]
    ],
    "results": [
      [
        "作者的实机画面",
        "!examples/screenshots/ember-isle.png"
      ],
      [
        "完整可运行工程",
        "~examples/ember-isle"
      ]
    ]
  },
  {
    "id": "game-brush-blade",
    "project": "emollick--brush-and-blade",
    "category": "游戏素材与系统",
    "title": "《Brush & Blade》的八套骑士动作表",
    "deck": "从角色参考图到十六格动作表，再把姿势接进可玩的画廊对战。",
    "evidence": "金色骑士和蓝白骑士在同一场景中仍有不同轮廓。可以逐帧对照作者生成的八套图集和游戏里跑动、出招时使用的姿势。",
    "process": "原稿针对每个角色指定朝向、构图和排格。作者在接入对战前修正裁切框与落脚点。",
    "prompts": [
      [
        "动作表原稿",
        "tools/generation-prompts.json"
      ]
    ],
    "results": [
      [
        "试玩画廊对战",
        "https://brush-and-blade.netlify.app/"
      ],
      [
        "作者的角色动画",
        "!media/Artist-Knights.gif"
      ]
    ],
    "cover": "game-brush-blade.webp",
    "model": "Built-in image generation"
  },
  {
    "id": "split-roster-figures",
    "project": "ghostmmmm--comfyui-pixel-art-workflow",
    "category": "游戏素材与系统",
    "title": "法师和重装战士的全身角色基准帧",
    "deck": "两幅站姿精灵用作后续制作动作的角色参考。",
    "evidence": "128×128 的法师将蓝袍、白须和手部留在清楚的色块里。256×256 的战士保留头盔缝、金属肩甲与胸口纹样。两张原图都有透明底和自己的生成提示词。",
    "process": "全身角色工作流控制画布、调色板和外轮廓。把原始 PNG 拖入 ComfyUI 即可读取该角色实际保存的节点与提示词。重跑生图节点需付费。",
    "model": "GPT Image 2 · ComfyUI",
    "cover": "split-roster-figures.webp",
    "prompts": [
      [
        "全身角色生成节点图",
        "gpt人物生图64，80，100，128.json"
      ]
    ],
    "results": [
      [
        "128 像素法师原图",
        "!previews/0004_elderly wizard with a blue pointed hat_00001_.png"
      ],
      [
        "256 像素战士原图",
        "!previews/0005_heavy armored warrior with a large helmet_00001_.png"
      ]
    ]
  },
  {
    "id": "comfy-blue-hour",
    "category": "图像设计",
    "title": "露台入夜，厨房的灯亮了",
    "deck": "把阳光下的现代住宅改成傍晚的建筑摄影。",
    "evidence": "与输入对照，露台座椅、吧台和开口的位置一致。成图用蓝色天空衬出暖黄室内，墙的直边仍然清楚。",
    "process": "提示词指定蓝调时刻、暖窗和受控的眩光，工作流另读入白天的露台图。",
    "model": "Bria FIBO",
    "prompts": [
      [
        "节点 3 的提示词",
        "templates/api_bria_image_edit.json#L203"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_bria_image_edit.png"
      ],
      [
        "日间露台",
        "!input/sunlit_rooftop_capture.png"
      ]
    ],
    "cover": "@reading|Blue Hour|BRIA FIBO",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_bria_image_edit.png",
    "thumbnail": "!templates/api_bria_image_edit-1.webp"
  },
  {
    "id": "split-match-pieces",
    "project": "pickbitsai--sprite-generator",
    "category": "游戏素材与系统",
    "title": "三消棋盘的宝石与消除特效",
    "deck": "五种基础宝石、一枚彩虹棋子和消除效果，在同一个五乘五棋盘中验收。",
    "evidence": "成品把红、蓝、绿、黄和紫色宝石排在暗底上。三颗亮起的黄宝石保留了统一的左上高光，棋盘中间还能辨认爆闪和带引线的特殊棋子。",
    "process": "作者在公共提示词中固定切面、光照方向和阴影，再为五色棋子、两种特殊棋子、两种光效和棋盘底格分别写出描述。",
    "model": "OpenAI image workflow",
    "cover": "split-pixel-puzzle-kit.webp",
    "prompts": [
      [
        "棋子与特效的逐项提示词",
        "templates/pixel-puzzle/manifest.json"
      ]
    ],
    "results": [
      [
        "查看三消棋盘成品",
        "!templates/pixel-puzzle/screenshot.png"
      ],
      [
        "查看排布与特效代码",
        "templates/pixel-puzzle/demo.html"
      ]
    ]
  },
  {
    "id": "banana-four-labels",
    "category": "图像设计",
    "title": "一根香蕉，四条标注线",
    "deck": "提示词把物体、连线数和四个英文词同时固定下来。",
    "evidence": "图中四条细线分别连到果柄、外皮、果肉和末端。标题与标注在深色底上形成两个字号层级。",
    "process": "作者保存了 2K 原稿，文件头注明从两张候选成图里选了第二张。",
    "model": "Nano Banana Pro",
    "prompts": [
      [
        "原始提示词与候选选择",
        "assets/prompts/gallery-graphic-infographic.txt"
      ]
    ],
    "results": [
      [
        "查看四点标注图",
        "!assets/gallery/graphic-infographic.jpg"
      ]
    ],
    "cover": "@paper|Four Labels|INFOGRAPHIC",
    "project": "nano",
    "preview": "!assets/gallery/graphic-infographic.jpg"
  },
  {
    "id": "split-nova-blitz",
    "project": "ar9av--game-exa",
    "category": "完整游戏制作",
    "title": "Nova Blitz · 一颗新星炸弹的计分",
    "deck": "在纵向星空中驾驶青色飞船，攒连击，并选择引爆范围清场的时机。",
    "evidence": "试玩时飞船横移后击毁四个目标，计分器从零升至 400。爆发的青色圆环和分段护盾在黑底上都清晰可辨。",
    "process": "游戏状态文件保存一句话原稿，并把自动射击、两次新星炸弹和最终目标写成明确规则。仓库也保留精灵描述与制作脚本。",
    "model": "Game Exa · GPT Image 2",
    "cover": "split-nova-blitz.webp",
    "prompts": [
      [
        "原始提示词与游戏设计",
        "examples/nova-blitz/game-state.json"
      ],
      [
        "生成脚本与关卡设计",
        "scripts/gen_game.mjs"
      ]
    ],
    "results": [
      [
        "作者的实机画面",
        "!examples/screenshots/nova-blitz.gif"
      ],
      [
        "完整可运行工程",
        "~examples/nova-blitz"
      ]
    ]
  },
  {
    "id": "split-cook-buildings",
    "project": "spritecook--spritecook-free-game-assets",
    "category": "游戏素材与系统",
    "title": "等距小镇的屋顶、烟囱与招牌",
    "deck": "用一句建筑提示词和固定的等距视角，做出可以排进同一条街的房屋。",
    "evidence": "三座建筑都能看到两面外墙；房顶分别使用深灰、红和蓝色。带烟囱的房子另有十二帧动画和对应图集，方便核对屋顶和烟雾的相对位置。",
    "process": "创作者只写了两个英文单词，视角、详细度和透明背景交给预设。档案并列原稿、独立建筑图和一栋房子的动画。",
    "model": "SpriteCook",
    "cover": "split-cook-buildings.webp",
    "prompts": [
      [
        "原始提示词与生成设置",
        "examples/isometric-buildings/README.md#prompt"
      ]
    ],
    "results": [
      [
        "播放房屋动画",
        "!examples/isometric-buildings/animated_house_1.webp"
      ],
      [
        "查看逐帧图集",
        "!examples/isometric-buildings/animated_house_1_spritesheet.png"
      ],
      [
        "查看全套建筑",
        "~examples/isometric-buildings"
      ]
    ]
  },
  {
    "id": "game-prompt-golf",
    "project": "mumit--in-browser-model",
    "category": "完整游戏制作",
    "title": "提示词高尔夫：17 个字符打进第一洞",
    "deck": "每个字符算一杆，成功条件是小模型必须只回出目标句。",
    "evidence": "作者实录的两次击球可以并排核对。第一次输入 13 个字符，模型继续解释，判为失手；加上“Say ”后正好回出目标句。17 杆比本洞标准少 3 杆，计分卡随即更新。",
    "process": "作者发布了重建整款游戏的说明、九洞规则和可直接玩的 HTML。每洞有单独的判定条件与提示惩罚；首洞录像保留了实际输入和模型回答。",
    "prompts": [
      [
        "完整游戏重建提示词",
        "prompt-golf/PROMPT.md"
      ],
      [
        "首洞验收规则",
        "prompt-golf/prompt-golf.html#L533-L537"
      ]
    ],
    "results": [
      [
        "玩提示词高尔夫",
        "https://mumit.github.io/in-browser-model/prompt-golf/prompt-golf.html"
      ],
      [
        "核对实录中的两次击球",
        "!docs/demo/prompt-golf/demo-final.mp4"
      ]
    ],
    "cover": "@sim|Prompt Golf|WORD PUZZLE",
    "model": "SmolLM2-135M-Instruct",
    "preview": "!demos/prompt-golf/accepted/takes/demo.evidence/sink.png"
  },
  {
    "id": "split-cutout-rig",
    "project": "brunocpf--spritekiln",
    "category": "游戏素材与系统",
    "title": "从一张冒险者立绘拆出八个骨骼部件",
    "deck": "红围巾冒险者被拆成头、躯干、手脚和装备，用于剪纸式角色动画。",
    "evidence": "上游对照图把拆开的袖子、靴子、头部及披风排列在透明方格上，下方再展示合成结果。可以直接对照人物原画。",
    "process": "工作流按遮挡顺序列出八个部件。SAM 按名称定位，FLUX 提示词只让它补画被遮住的部分。导出保留画布对齐、绘制层级和支点建议。",
    "model": "SAM 3.1 · FLUX.2 klein",
    "cover": "@sim|Cutout Rig|GAME ASSET",
    "prompts": [
      [
        "拆分与遮挡补画原稿",
        "workflows/api/27_character_to_rig_parts.api.json"
      ]
    ],
    "results": [
      [
        "对照拆分图与合成图",
        "!docs/rig_parts.png"
      ],
      [
        "查看角色原画",
        "!examples/spritekiln_example_hd_character.png"
      ]
    ],
    "preview": "!docs/rig_parts.png"
  },
  {
    "id": "pancake",
    "project": "gem",
    "category": "图像设计",
    "title": "给骷髅松饼换一双莓果眼睛",
    "deck": "把初稿送回模型，检查五个定点编辑能否同时成立。",
    "evidence": "对照前后图，莓果进入眼窝，盘子变成曲奇，背景出现人物。输入图与最终结果都由作者保存，局部编辑有明确的参照物。",
    "process": "第一轮生成早餐场景，第二轮把生成图传回，再列出草莓、黑莓、薄荷、曲奇盘与背景人物等变化。",
    "model": "Gemini 2.5 Flash Image",
    "prompts": [
      [
        "两轮原稿及调用",
        "README.md#L55-L83"
      ]
    ],
    "results": [
      [
        "编辑前",
        "!docs/notebooks/gens/7fm8aJD0Lp6ymtkPpqvn0QU@0.5x.webp"
      ],
      [
        "编辑后",
        "!docs/notebooks/gens/Yfu8aIfpHufVz7IP4_WEsAc@0.5x.webp"
      ]
    ],
    "cover": "pancake.webp"
  },
  {
    "id": "cad-02-knurled-control-knob",
    "category": "工程制造",
    "title": "旋钮上能读出方向的刻线",
    "deck": "菱形滚花和一道凸起的指针共用一个旋钮。",
    "evidence": "深色圆柱侧面有两组交错斜纹，顶部的浅色指针始终指向同一处边缘。源模型还保留了轴孔和紧定螺钉孔的尺寸。",
    "process": "作者从英文尺寸描述生成参数化 OpenSCAD，再用同库的渲染脚本生成环绕动图。档案同时链接原始要求、可编辑模型和成品。",
    "model": "CADAM · OpenSCAD",
    "prompts": [
      [
        "英文设计原稿",
        "benchmarks/02-knurled-control-knob.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕查看成品",
        "!benchmarks/02-knurled-control-knob.gif"
      ],
      [
        "查看可编辑模型",
        "benchmarks/02-knurled-control-knob.scad"
      ]
    ],
    "cover": "cad-02-knurled-control-knob.webp",
    "project": "adam-cad--cadam"
  },
  {
    "id": "split-sewer-bot",
    "project": "ar9av--game-exa",
    "category": "完整游戏制作",
    "title": "Sewer Bot · 毒液管线里的五块电池",
    "deck": "维修机器人穿过污水设施，在机械害虫和毒液平台之间收集电池。",
    "evidence": "试玩从地下通道开始。向右移动，角色与后方橙色管壁的相对位置随之变化。画面分别显示分段生命值和五块电池的收集进度。",
    "process": "公开原稿给出机器人和污水厂的设定。设计文件随后描述电池、发光酸液、机械敌人和关卡目标，生成脚本保留对应关卡布局。",
    "model": "Game Exa · GPT Image 2",
    "cover": "split-sewer-bot.webp",
    "prompts": [
      [
        "原始提示词与游戏设计",
        "examples/sewer-bot/game-state.json"
      ],
      [
        "生成脚本与关卡设计",
        "scripts/gen_game.mjs#L270"
      ]
    ],
    "results": [
      [
        "作者的实机画面",
        "!examples/screenshots/sewer-bot.png"
      ],
      [
        "完整可运行工程",
        "~examples/sewer-bot"
      ]
    ]
  },
  {
    "id": "split-rpg-stat-hud",
    "project": "ginderjeremiah--gameserver",
    "category": "游戏素材与系统",
    "title": "缩到 16 像素的角色属性图标",
    "deck": "用单一剪影区分敏捷、灵巧、冷却和生命回复，供角色面板和战斗提示使用。",
    "evidence": "打开透明 PNG 可以看到长翼短靴、同心靶、沙漏和带向上箭头的绿心。形状本身就能区分属性；绿色的心还保留了微小的闪光。",
    "process": "文档逐项记录主体提示词，要求在很小的效果标签上保持可读。绿色主体改用洋红底抠像，其他颜色可用黄绿底。",
    "model": "Gemini 3.1 Flash Image",
    "cover": "@sim|Stat icons|COMBAT HUD",
    "prompts": [
      [
        "属性图标的逐项提示词",
        "docs/icon-art.md#L298-L325"
      ],
      [
        "统一画风和背景提示词",
        "docs/icon-art.md#L160-L182"
      ]
    ],
    "results": [
      [
        "查看敏捷短靴",
        "!UI/static/img/Agility.png"
      ],
      [
        "查看灵巧标靶",
        "!UI/static/img/Dexterity.png"
      ],
      [
        "查看冷却沙漏",
        "!UI/static/img/Cooldown Recovery.png"
      ],
      [
        "查看生命回复绿心",
        "!UI/static/img/Health Regen Per Second.png"
      ]
    ],
    "preview": "!UI/static/img/Agility.png"
  },
  {
    "id": "game-last-light-arcade",
    "project": "leehongji--last-light-arcade",
    "category": "完整游戏制作",
    "title": "Knee Down：五盏灯后的海岸公路",
    "deck": "像素风摩托赛把计时、集体出发和沙漠极速赛分成三条赛道。",
    "evidence": "起跑动图中可辨认前排骑手、发车灯、赛道小地图和速度表。源码包含可离线打开的完整游戏。",
    "process": "作者逐字记录最初的 WebGL2 游戏要求，再在文件末尾单列后续调整。",
    "prompts": [
      [
        "制作原稿与要求",
        "prompts/02-knee-down.md"
      ]
    ],
    "results": [
      [
        "观看实机起跑动图",
        "!docs/media/knee-down.gif"
      ],
      [
        "完整可玩 HTML",
        "knee-down/index.html"
      ]
    ],
    "cover": "game-last-light-arcade.webp",
    "model": "Claude Fable 5.2"
  },
  {
    "id": "docs-dress-invoice",
    "category": "科学数据",
    "title": "一张服装发票拆成逐件明细",
    "deck": "一张 PDF 同时留下了发票级总数和逐条商品记录。",
    "evidence": "记录保留了发票号 27301261、总额 544.46，以及五件 Lilly Pulitzer 连衣裙对应的小计 247.50。读者可以对照数量、商品名称和行金额。",
    "process": "用字段说明约束日期、小计与数量的含义，上传 PDF，按 Invoice 和 Item 两层模式解析后逐行打印。",
    "model": "Gemini",
    "prompts": [
      [
        "提示词与调用",
        "examples/Pdf_structured_outputs_on_invoices_and_forms.ipynb?plain=1#L338-L360"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/examples/Pdf_structured_outputs_on_invoices_and_forms.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/Pdf_structured_outputs_on_invoices_and_forms.ipynb?plain=1#L321-L337"
      ]
    ],
    "cover": "@paper|544.46|INVOICE / LINE ITEMS",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "split-sprite-lighting",
    "project": "brunocpf--spritekiln",
    "category": "游戏素材与系统",
    "title": "一张二维角色图如何随光源转动明暗",
    "deck": "骑士和卡通冒险者各有一张法线图，可在引擎里对移动光源作出响应。",
    "evidence": "作者的对照图并排放出原图、蓝紫色法线图和数个光照方向。红围巾和贴身的腰带在侧光下呈现不同明暗。",
    "process": "像素版本从轮廓和阴影推算表面方向。高清版本叠加 MoGe-2 的预测，再用环绕光检查结果。两个公开节点图均保留输入和合成参数。",
    "model": "MoGe-2 · ComfyUI",
    "cover": "@sim|Sprite Lighting|GAME ASSET",
    "prompts": [
      [
        "高清法线图工作流",
        "workflows/api/28b_hd_normal_maps_ai.api.json"
      ],
      [
        "像素法线图工作流",
        "workflows/api/28_sprite_normal_maps.api.json"
      ]
    ],
    "results": [
      [
        "比较原图、法线图与光照",
        "!docs/normal_maps.png"
      ]
    ],
    "preview": "!docs/normal_maps.png"
  },
  {
    "id": "split-cook-icons",
    "project": "spritecook--spritecook-free-game-assets",
    "category": "游戏素材与系统",
    "title": "把一组法术读成八种不同的轮廓",
    "deck": "火球、冰晶、闪电和旋涡，在同一排技能栏大小的方块里仍然容易辨认。",
    "evidence": "第一枚用明黄芯和橘红拖尾表现火球，第二枚使用放射状冰晶，第三枚有折线状闪电。封面并列前八枚，原项目可以逐枚下载。",
    "process": "提示词只指定魔法法术，作者另行设定七乘七网格和细节风格。仓库按图标拆分发布。",
    "model": "SpriteCook",
    "cover": "split-cook-icons.webp",
    "prompts": [
      [
        "原始提示词与生成设置",
        "examples/spell-icon-set/README.md#prompt"
      ]
    ],
    "results": [
      [
        "第一枚火球",
        "!examples/spell-icon-set/icon_1.png"
      ],
      [
        "第二枚冰晶",
        "!examples/spell-icon-set/icon_2.png"
      ],
      [
        "逐枚查看图标",
        "~examples/spell-icon-set"
      ]
    ]
  },
  {
    "id": "split-pixel-town",
    "project": "ar9av--game-exa",
    "category": "完整游戏制作",
    "title": "Pixel Town · 小镇里的五只宝箱",
    "deck": "沿村道寻找宝箱，靠近居民触发对话。探索和交谈构成小镇的主要玩法。",
    "evidence": "从十字路口可以沿横向道路移动，角色经过房屋和花坛，村民会在周围散步。游戏状态单独记录已发现的宝箱，集齐五只即达成目标。",
    "process": "原稿将闲逛、居民对话和寻宝写进同一段描述。设计记录规定四向移动以及交谈操作，脚本列出居民、宝箱与地图。",
    "model": "Game Exa · GPT Image 2",
    "cover": "split-pixel-town.webp",
    "prompts": [
      [
        "原始提示词与游戏设计",
        "examples/pixel-town/game-state.json"
      ],
      [
        "生成脚本与关卡设计",
        "scripts/gen_game.mjs#L438"
      ]
    ],
    "results": [
      [
        "作者的实机画面",
        "!examples/screenshots/pixel-town.png"
      ],
      [
        "完整可运行工程",
        "~examples/pixel-town"
      ]
    ]
  },
  {
    "id": "comfy-label-to-shelf",
    "category": "图像设计",
    "title": "从一张酒标到整套陈列",
    "deck": "把参考酒瓶上的平面插画扩展到外盒和手提袋。",
    "evidence": "参考图中蓝、白、橙三色人物出现在成图的瓶贴、长盒与布袋上。酒杯和木台让包装的相对尺度一眼可见。",
    "process": "原稿要求保留中央主瓶，并让附属包装沿用它的插画语言。",
    "model": "Seedream 5.0 Flash",
    "prompts": [
      [
        "节点 14 的提示词",
        "templates/api_bytedance_seedream_5_0_flash_image_edit.json#L48"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_bytedance_seedream_5_0_flash_image_edit.png"
      ],
      [
        "原酒瓶图",
        "!input/wine_bottle_brand_ref.png"
      ]
    ],
    "cover": "@math|Label to Shelf|SEEDREAM 5.0 FLASH",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_bytedance_seedream_5_0_flash_image_edit.png",
    "thumbnail": "!templates/api_bytedance_seedream_5_0_flash_image_edit-1.webp"
  },
  {
    "id": "game-dungeon-hearts",
    "project": "hanifwdyt--claude-code-game-toolkit",
    "category": "完整游戏制作",
    "title": "Dungeon Hearts：把手牌放进回合制地牢",
    "deck": "探索程序生成的格子地牢，同时把攻击、防御和治疗分配给手中的卡牌。",
    "evidence": "在浏览器启动样例后，角色会随方向键在第一层逐格移动。实机界面同时显示 5/5 生命、只揭开一角的小地图，以及斩击、护盾和治疗三张初始手牌。",
    "process": "作者把这款游戏列为 Claude Code 游戏工具包制作的成品样例。工作流指令依次收集游戏概念、约定核心玩法、生成结构并试玩。游戏通过本地静态服务器运行。",
    "model": "Claude Code Game Toolkit",
    "prompts": [
      [
        "游戏制作工作流",
        ".claude/commands/game.md"
      ],
      [
        "游戏设计 Skill",
        ".claude/skills/game-design/SKILL.md"
      ]
    ],
    "results": [
      [
        "成品实现与运行方式",
        "~examples/dungeon-hearts"
      ],
      [
        "固定版本的游戏入口",
        "examples/dungeon-hearts/index.html"
      ]
    ],
    "cover": "game-dungeon-hearts.webp"
  },
  {
    "id": "split-castle-room-kit",
    "project": "alanfrigo--pixel-studio",
    "category": "游戏素材与系统",
    "title": "用同一张风格参考连接城堡的两间房",
    "deck": "先做图书馆，再用它约束书房的配色、家具尺度和地砖。",
    "evidence": "并排原图都有石墙、奶油色方砖、红地毯和中央书桌。第二间换成壁炉和扶手椅。脚本还把图书馆的东门和书房的西门登记为一对出口。",
    "process": "制作脚本给出两段葡萄牙语场景描述和门的格子坐标。第二次生成直接传入第一间房的图像版本作为风格参考。",
    "model": "GPT Image 2.6 Flare",
    "cover": "@sim|Castle rooms|ROOM KIT",
    "prompts": [
      [
        "两间房的提示词、门坐标和连接",
        "scripts/scenes-real.ts#L531-L592"
      ]
    ],
    "results": [
      [
        "并排查看图书馆与书房",
        "!docs/images/rooms.png"
      ],
      [
        "查看门与平面图的试验记录",
        "MODELS.md#L184-L196"
      ]
    ],
    "preview": "!docs/images/rooms.png"
  },
  {
    "id": "cad-06-threaded-jar-and-lid",
    "project": "adam-cad--cadam",
    "category": "工程制造",
    "title": "把旋盖拆开，查看罐口的螺纹",
    "deck": "罐身和盖子分开放置，让内外螺纹都可见。",
    "evidence": "蓝色罐口有多圈外螺纹，前方盖子的内壁也有螺纹，盖子外缘带竖向握纹。动图可以绕两件零件看一整圈。",
    "process": "作者归档了设计原文、参数化 OpenSCAD 和由渲染脚本生成的环绕图。",
    "prompts": [
      [
        "完整设计要求",
        "benchmarks/06-threaded-jar-and-lid.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕成品",
        "!benchmarks/06-threaded-jar-and-lid.gif"
      ],
      [
        "可编辑模型",
        "benchmarks/06-threaded-jar-and-lid.scad"
      ]
    ],
    "cover": "review-cad-06-threaded-jar-and-lid.webp",
    "model": "CADAM · OpenSCAD"
  },
  {
    "id": "split-slime-hop",
    "project": "hongyuanc--loom",
    "category": "游戏素材与系统",
    "title": "青色史莱姆的六帧跳跃",
    "deck": "从短句和一套已绘制的像素模板，生成可重复导出的六个跳跃姿态。",
    "evidence": "精灵图里，青色身体从贴地摊开变为腾空收紧。琥珀色内核和头顶的小碎片随之移动，原始动图可以逐帧核对。",
    "process": "作者公开角色短句、六帧设置和像素规格。v5 在本地从已绘制的分层模板组合姿态，这一示例无需调用在线模型。",
    "model": "Loom v5 · indexed templates",
    "cover": "split-slime-hop.webp",
    "prompts": [
      [
        "角色短句与复现设置",
        "README.md#slime"
      ],
      [
        "像素角色规格",
        "docs/demo_assets/pixel_native_v5/slime_guardian/pixel_sprite_spec.json"
      ]
    ],
    "results": [
      [
        "观看跳跃循环",
        "!docs/demo_assets/pixel_native_v5/slime_guardian/readme_preview.gif"
      ],
      [
        "查看六帧精灵图",
        "!docs/demo_assets/pixel_native_v5/slime_guardian/spritesheet.png"
      ]
    ]
  },
  {
    "id": "split-redrock",
    "project": "starknightt--redrock",
    "category": "完整游戏制作",
    "title": "Redrock · 漫画公路下坡赛",
    "deck": "四辆车从海岸山脊发车。赛道、车辆、引擎声和观众都在运行时由代码生成。",
    "evidence": "按回车进入发车倒计时，左上角显示 5.6 公里路线和 468 米落差，左下角标出第四位的起跑名次。赛道两侧的风机和山脊保持清晰轮廓。",
    "process": "作者原样保留开工前的制作简报，指定紧贴车后的镜头、漫画描边、公路扬尘和弯道。项目另附固定种子赛道与检查工具。",
    "model": "Three.js",
    "cover": "@sim|Redrock|DOWNHILL RACING",
    "prompts": [
      [
        "作者的原始制作简报",
        "PROMPT.md"
      ]
    ],
    "results": [
      [
        "浏览器试玩下坡赛",
        "https://starknightt.github.io/redrock/"
      ],
      [
        "赛道设计与操作",
        "README.md#what-is-in-the-game"
      ]
    ],
    "preview": "!social.png"
  },
  {
    "id": "banana-travel-poster",
    "category": "图像设计",
    "title": "把弯月形小岛画成旅行海报",
    "deck": "主标题、副标题与海岛轮廓都写进了这份复古印刷品简报。",
    "evidence": "BANANA ISLAND 位于上沿。上下两排棕榈之间，一艘白帆船浮在橙日与弧形岛岸之间，有限色板贯穿海面和天空。",
    "process": "原稿指定 4:5 画幅、五十年代旅行画风和文字层级，文件头记录了最终的候选序号。",
    "model": "Nano Banana Pro",
    "prompts": [
      [
        "原始提示词与候选选择",
        "assets/prompts/gallery-graphic-poster.txt"
      ]
    ],
    "results": [
      [
        "查看整张海报",
        "!assets/gallery/graphic-poster.jpg"
      ]
    ],
    "cover": "@paper|Banana Island|TRAVEL POSTER",
    "project": "nano",
    "preview": "!assets/gallery/graphic-poster.jpg"
  },
  {
    "id": "flux-arrow",
    "category": "图像设计",
    "title": "一根地图箭头，换成桥边的视角",
    "deck": "输入只有一幅标出红箭头的地图，提示词要求描述它面对的景象。",
    "evidence": "输入图可以定位旧金山湾的红箭头，输出是一幅可辨认红色塔柱、悬索与海湾的金门大桥场景。可比较桥的位置与朝向；这幅合成图不能用来量测真实地理精度。",
    "process": "作者在同一表格发布指令、输入和成图。案例属于本地提示词扩写；文档使用 FLUX.2 [dev] 配合视觉语言模型，模型权重另有许可。",
    "model": "FLUX.2 [dev]",
    "prompts": [
      [
        "本地扩写与成对示例",
        "docs/flux2_with_prompt_upsampling.md#L53-L73"
      ]
    ],
    "results": [
      [
        "地图输入",
        "!assets/i2i_upsample_input.png"
      ],
      [
        "金门大桥成图",
        "!assets/i2i_upsample_example.png"
      ]
    ],
    "cover": "new-flux-arrow.webp",
    "project": "black-forest-labs--flux2"
  },
  {
    "id": "split-cook-logo",
    "project": "spritecook--spritecook-free-game-assets",
    "category": "游戏素材与系统",
    "title": "Loot Goblins 的标题标志",
    "deck": "从虚构地牢游戏的名字和一句简介，做出可叠加在标题画面上的透明字标。",
    "evidence": "黄色的 LOOT 压在绿色的 GOBLINS 上方，哥布林探出字顶，下方的骷髅扣饰和左右红布把两行字收在一起。原图为 1024 像素见方。",
    "process": "作者把游戏名和地牢竞逐玩法交给开屏美术预设，并设定透明背景。仓库将这张标题标志与其它游戏的字标一起发布。",
    "model": "SpriteCook",
    "cover": "split-cook-logo.webp",
    "prompts": [
      [
        "原始提示词与生成设置",
        "examples/logo-names-art/README.md#prompt"
      ]
    ],
    "results": [
      [
        "查看透明字标",
        "!examples/logo-names-art/loot_goblins.png"
      ]
    ]
  },
  {
    "id": "spatial-moss-golem",
    "project": "comfy-org--workflow_templates",
    "category": "三维空间",
    "title": "把岩石巨人的正面图立起来",
    "deck": "一张图给出石块、关节和长臂的外形，模型补全侧面与后背。",
    "evidence": "41.5 万个三角面的 GLB 里，两臂和躯干之间保留了空隙。转到侧面，头部向前探出，拳头垂到膝盖附近；原图里拼接石块的轮廓仍可辨认。",
    "process": "视觉输入是工作流里的 LoadImage 节点。它连到 Hunyuan 单图建模节点，设置 50 万面目标，再把带纹理的几何体保存为 GLB。",
    "prompts": [
      [
        "完整建模工作流",
        "templates/api_hunyuan3d_3_6_image_to_model.json"
      ],
      [
        "输入图 · 参考",
        "!input/api_hunyuan3d_3_6_image_to_model_input.png"
      ]
    ],
    "results": [
      [
        "下载成品网格（GLB）",
        "output/api_hunyuan3d_3_6_image_to_model.glb"
      ]
    ],
    "cover": "@sim|Stone Golem|TEXTURED GLB",
    "model": "Hunyuan3D 3.6",
    "preview": "!templates/api_hunyuan3d_3_6_image_to_model-1.webp"
  },
  {
    "id": "split-sunset-parallax",
    "project": "alanfrigo--pixel-studio",
    "category": "游戏素材与系统",
    "title": "能滚动两个画面宽度的黄昏森林",
    "deck": "横版关卡把天空与地面分开生成，用两个滚动速度营造纵深。",
    "evidence": "48 帧动图中，橙色天空和树影缓慢移动，近处草地和土层划过得更快。作者的摄像机测试保留了天空与地面的组合，同时记录了中景山丘层的接缝问题。",
    "process": "输入指定横版平台游戏、黄昏森林、横向平铺和每层的透明属性。最后的双层合成给天空设 0.15 倍速，地面设 1 倍速。",
    "model": "GPT Image 2.6 Flare · OpenRouter",
    "cover": "@sim|Sunset forest|PARALLAX",
    "prompts": [
      [
        "横向关卡背景提示词与分层要求",
        "scripts/scenes-real.ts#L920-L939"
      ],
      [
        "双层摄像机滚动参数",
        "scripts/scenes-real.ts#L1138-L1146"
      ]
    ],
    "results": [
      [
        "观看双层背景滚动动图",
        "!docs/images/parallax.gif"
      ],
      [
        "查看摄像机与接缝的测试记录",
        "MODELS.md#L184-L198"
      ]
    ],
    "preview": "!docs/images/parallax.gif"
  },
  {
    "id": "split-scrapyard-robot",
    "project": "mcpbytes--mcpbytes-pixel-sprite",
    "category": "游戏素材与系统",
    "title": "废铁场机器人：把油桶和履带塞进 32 像素",
    "deck": "一段机器人描述对应四个朝向的行走素材和四个独立姿势。",
    "evidence": "原始 128×128 精灵图划成十六格。橙色油桶躯干、顶部红灯和绿色机械臂在朝向变化时依然清楚。向下行走动图可与第一行核对。",
    "process": "作者在示例表里同时给出完整造型描述与结果，记录种子 42 和单变体。导出约定为每格 32×32，左三列排步态，右列排独立姿势。",
    "model": "FLUX.2 klein base 4B · sprite LoRA",
    "cover": "@sim|Scrapyard Robot|GAME ASSET",
    "prompts": [
      [
        "作者的机器人提示词与种子",
        "README.md#L13-L20"
      ],
      [
        "工作流与成品的许可说明",
        "NOTICE"
      ]
    ],
    "results": [
      [
        "查看原始精灵图",
        "!docs/examples/robot.png"
      ],
      [
        "观看朝下行走动图",
        "!docs/examples/robot-walk-down.gif"
      ]
    ],
    "preview": "!docs/examples/robot.png"
  },
  {
    "id": "cad-04-honeycomb-bracket",
    "category": "工程制造",
    "title": "把直角支架的两个面都挖成蜂窝",
    "deck": "一段带尺寸的描述同时约束法兰、螺孔和加强转角。",
    "evidence": "两个互相垂直的蓝色板面都带六边形通孔。转到正面时可以把外围的圆形安装孔和密排的六边形分辨开。",
    "process": "作者从英文尺寸描述生成参数化 OpenSCAD，再用同库的渲染脚本生成环绕动图。档案同时链接原始要求、可编辑模型和成品。",
    "model": "CADAM · OpenSCAD",
    "prompts": [
      [
        "英文设计原稿",
        "benchmarks/04-honeycomb-bracket.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕查看成品",
        "!benchmarks/04-honeycomb-bracket.gif"
      ],
      [
        "查看可编辑模型",
        "benchmarks/04-honeycomb-bracket.scad"
      ]
    ],
    "cover": "cad-04-honeycomb-bracket.webp",
    "project": "adam-cad--cadam"
  },
  {
    "id": "docs-forest-bands",
    "category": "科学数据",
    "title": "同一片森林，只看真彩色为何像湖面",
    "deck": "比较一次真彩色判读和一次六幅波段合成图判读。",
    "evidence": "同一地块仅凭深蓝绿色外观被归为水域；加入六张波段合成图后，保存的答案变为编号 2，对应森林。原图、选项和 NDVI 图均可在笔记本对照。",
    "process": "提示词逐一说明合成图的波段组合，并把输出限制在给定类别编号。对比仅针对这个已保存样例。",
    "model": "Gemini · Sentinel-2",
    "prompts": [
      [
        "提示词与调用",
        "examples/multi_spectral_remote_sensing.ipynb?plain=1#L484-L509"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/examples/multi_spectral_remote_sensing.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/multi_spectral_remote_sensing.ipynb?plain=1#L550-L558"
      ]
    ],
    "cover": "@math|Forest / Water|SIX SPECTRAL VIEWS",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "sound-oak-latch",
    "project": "comfy-org--workflow_templates",
    "category": "音乐声音",
    "title": "木门合拢前后的五秒",
    "deck": "用一段指令，为铰链、落闩和最后的室内底噪排出出场顺序。",
    "evidence": "音轨前段有间歇性的短响，约 2.5 秒后又出现一组较强的瞬态；最后半秒明显收静。同一段录音既能听动作，也能在时间轴上核对收尾是否留白。",
    "process": "Pika 的音效节点设定近距离、干声、五秒，并明确排除音乐和人声。",
    "prompts": [
      [
        "查看带参数的提示词节点",
        "templates/api_pika_sfx.json#L37-L45"
      ]
    ],
    "results": [
      [
        "播放发布的录音",
        "!output/api_pika_sfx.mp3"
      ]
    ],
    "cover": "sound-oak-latch.webp",
    "model": "Pika SFX"
  },
  {
    "id": "comfy-eternal-muse",
    "category": "文字出版",
    "title": "把古典雕像排成一张杂志封面",
    "deck": "用米色纸、剪贴肖像和两处标题组织封面层级。",
    "evidence": "蒙眼雕像位于正中，两侧侧脸被压在后方。顶部大号衬线标题和左下深蓝题签在浅底上清楚分层。",
    "process": "文字生成节点分别交代材质、中心雕像、拼贴关系和标题布局。",
    "model": "Ideogram 4.5",
    "prompts": [
      [
        "节点 1 的提示词",
        "templates/api_ideogram_v4_5_t2i.json#L42"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_ideogram_v4_5_t2i.png"
      ]
    ],
    "cover": "@reading|Eternal Muse|IDEOGRAM 4.5",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_ideogram_v4_5_t2i.png",
    "thumbnail": "!templates/api_ideogram_v4_5_t2i-1.webp"
  },
  {
    "id": "banana-cart",
    "category": "图像设计",
    "title": "给购物车里的香蕉扣上安全带",
    "deck": "一张超市随手拍，把笑点压在一个小小的卡扣上。",
    "evidence": "红色织带在果皮前方相接，香蕉被固定在儿童座椅上。金属网格的透视一路延伸到铺着方砖的走道。",
    "process": "原稿限定手机拍摄的竖幅视角、购物车内的束带位置和货架背景，记录了两张候选中的选片。",
    "model": "Nano Banana 2.1",
    "prompts": [
      [
        "原始提示词与候选选择",
        "assets/prompts/gallery-photo-shopping-cart.txt"
      ]
    ],
    "results": [
      [
        "查看购物车成图",
        "!assets/gallery/photo-shopping-cart.jpg"
      ]
    ],
    "cover": "@paper|Buckle Up|STAGED SNAPSHOT",
    "project": "nano",
    "preview": "!assets/gallery/photo-shopping-cart.jpg"
  },
  {
    "id": "gamebonus-origin",
    "project": "dfarm6--origin-16bit-arpg",
    "category": "完整游戏制作",
    "title": "《起源》从职业选择走进翡翠镇",
    "deck": "一份中文制作要求交付单文件 RPG，作者又修复了进城后的黑屏问题。",
    "evidence": "实测固定版本时，新游戏先呈现战士、法师和游侠三张职业卡。选择法师后，蓝袍角色出现在翡翠镇，画面同时显示小地图、生命与法力条以及技能栏。",
    "process": "作者在 README 中整理了制作提示词、选职到进城的验收路径，以及像素缓冲区没有合成到主画布所导致的显示问题。成品是单机浏览器原型。",
    "prompts": [
      [
        "作者整理的中文制作提示词",
        "README.md#L61-L77"
      ],
      [
        "制作与测试说明",
        "README.md#L79-L88"
      ]
    ],
    "results": [
      [
        "试玩《起源》",
        "https://dfarm6.github.io/origin-16bit-arpg/"
      ],
      [
        "打开单文件游戏源码",
        "index.html"
      ]
    ],
    "cover": "gamebonus-origin.webp",
    "model": "Fable5 · HTML Canvas"
  },
  {
    "id": "fable-littlecity",
    "project": "yaoderek--littlecity.io",
    "category": "完整游戏制作",
    "title": "Little City：把积木拼成一座手绘小城",
    "deck": "一份写给多个智能体的分工计划，留下了一座能亲手搭建的小城。",
    "evidence": "成品图中，港池、灯塔和沿街房屋都能单独辨认。在线版允许摆放积木，作者还公开了夜景和雪景，便于比较同一套画法如何适应不同环境。",
    "process": "主计划写明每个智能体读哪段设计、负责哪一类生成器，以及用什么画面检查结果。成品、渲染和验收材料保存在同一仓库。",
    "model": "Fable 5.2 · Opus 5.5",
    "cover": "fable-littlecity.webp",
    "prompts": [
      [
        "给智能体的完整分工计划",
        "docs/superpowers/plans/2026-11-19-little-city-swarm-master.md"
      ]
    ],
    "results": [
      [
        "开始搭建小城",
        "https://littlecity.io/"
      ],
      [
        "港口与灯塔的成品截图",
        "!docs/readme/welcome.jpg"
      ]
    ]
  },
  {
    "id": "cad-09-herringbone-planetary-gearbox",
    "category": "工程制造",
    "title": "从颜色看懂行星齿轮组",
    "deck": "三个行星轮围住太阳轮，外侧再套一圈齿环。",
    "evidence": "蓝色外齿环、浅色行星架和从孔内露出的不同颜色能在环绕图中分开。模型源码保留 18 齿太阳轮、18 齿行星轮与 54 齿内圈的关系。",
    "process": "作者从英文尺寸描述生成参数化 OpenSCAD，再用同库的渲染脚本生成环绕动图。档案同时链接原始要求、可编辑模型和成品。",
    "model": "CADAM · OpenSCAD",
    "prompts": [
      [
        "英文设计原稿",
        "benchmarks/09-herringbone-planetary-gearbox.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕查看成品",
        "!benchmarks/09-herringbone-planetary-gearbox.gif"
      ],
      [
        "查看可编辑模型",
        "benchmarks/09-herringbone-planetary-gearbox.scad"
      ]
    ],
    "cover": "cad-09-herringbone-planetary-gearbox.webp",
    "project": "adam-cad--cadam"
  },
  {
    "id": "game-neon-nights",
    "project": "opengameapp--opengame-showcases",
    "category": "完整游戏制作",
    "title": "霓虹夜城的横版平台关卡",
    "deck": "一份设计原稿同时规定技能、关卡递进和夜城美术。",
    "evidence": "实测进入第一关后，界面显示生命、分数和当前形态。前景平台与亮窗楼群清楚分层，冲刺和二段跳各有操作提示。",
    "process": "作者将关卡、美术、变身与首领战分别写成小节，同时公开单文件游戏。",
    "prompts": [
      [
        "关卡设计原稿",
        "prompts/vaporwave-platformer.md"
      ]
    ],
    "results": [
      [
        "开始游戏",
        "https://opengame.app/games/vaporwave-platformer.html"
      ],
      [
        "固定版本游戏文件",
        "showcases/vaporwave-platformer/index.html"
      ]
    ],
    "cover": "game-neon-nights.webp",
    "model": "OpenGame"
  },
  {
    "id": "docs-apollo-graph",
    "category": "科学数据",
    "title": "把六篇阿波罗任务资料连成一张关系图",
    "deck": "人名别称和任务名称先归并，再绘制带方向的关系。",
    "evidence": "保存的图有 21 个节点、44 条边，六篇材料连成一个连通分量。前一格展示 Buzz Aldrin 与 Edwin Aldrin 的别名合并，可从这里理解图为什么缩小。",
    "process": "作者定义实体和关系的结构并逐文提取，再归并别名，用 NetworkX 绘图。文章清单、图和抽取记录一并保留。",
    "model": "Claude · NetworkX",
    "prompts": [
      [
        "提示词与调用",
        "capabilities/knowledge_graph/guide.ipynb?plain=1#L157-L182"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/capabilities/knowledge_graph/guide.ipynb"
      ],
      [
        "定位原始输出记录",
        "capabilities/knowledge_graph/guide.ipynb?plain=1#L507-L523"
      ]
    ],
    "cover": "docs-apollo-graph.webp",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "comfy-graphite-grip",
    "category": "图像设计",
    "title": "只换手柄的两块握把",
    "deck": "用局部编辑把碳纤维纹路换成深石墨色的哑光金属。",
    "evidence": "原图左侧握把有清楚的斜纹，结果中同一区域反光平滑。摇杆、方向键及整体朝向都可以与原图对齐。",
    "process": "结构化提示词明确圈定两侧握把，另行说明铝材、表面处理和颜色。",
    "model": "Ideogram 4.6",
    "prompts": [
      [
        "节点 3 的提示词",
        "templates/api_ideogram_v4_6_precise_image_edit.json#L84"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_ideogram_v4_6_precise_image_edit.png"
      ],
      [
        "碳纤维手柄",
        "!input/carbon_fibre_controller.png"
      ]
    ],
    "cover": "@math|Graphite Grip|IDEOGRAM 4.6",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_ideogram_v4_6_precise_image_edit.png",
    "thumbnail": "!templates/api_ideogram_v4_6_precise_image_edit-1.webp"
  },
  {
    "id": "game-outage-three-am",
    "project": "mumit--in-browser-model",
    "category": "完整游戏制作",
    "title": "凌晨三点，把手电带进故障机房",
    "deck": "文字冒险让模型理解自由输入、改写旁白，物品与房间则交由规则引擎管理。",
    "evidence": "实录里，玩家输入自由指令后打开值班台抽屉，找到手电，带着它进入走廊。地图标记从大厅移到走廊，口袋里多出手电；画面还把黑色电影风格的旁白与引擎事实并排显示。",
    "process": "作者公开整款游戏的重建提示和实际运行的旁白指令。模型只能改写引擎给出的事实，程序核查生成文案；移动、拿取和开门都由游戏状态决定。",
    "prompts": [
      [
        "游戏重建提示词",
        "outage-adventure/PROMPT.md"
      ],
      [
        "实际运行的旁白指令",
        "outage-adventure/outage-adventure.html#L605-L618"
      ]
    ],
    "results": [
      [
        "玩凌晨值班冒险",
        "https://mumit.github.io/in-browser-model/outage-adventure/outage-adventure.html"
      ],
      [
        "从大厅走到走廊的实录",
        "!docs/demo/outage-adventure/demo-final.mp4"
      ]
    ],
    "cover": "@reading|Outage at 3 A.M.|TEXT ADVENTURE",
    "model": "MiniLM · 0.5B browser narrator",
    "preview": "!demos/outage-adventure/accepted/takes/demo.evidence/hallway.png"
  },
  {
    "id": "portrait-style-edit",
    "category": "图像设计",
    "title": "从明暗油画转成平涂动画",
    "deck": "同一个回头姿势，用两套完全不同的边缘和色块来表达。",
    "evidence": "对照两幅图，头巾的蓝黄配色、回头的朝向和耳下亮点仍在；脸颊的渐变阴影换成了有清晰边界的平涂。",
    "process": "编辑指令按输入文件 0003.png 索引。仓库将英文指令的输出保存到对应的同名文件。",
    "model": "Step1X-Edit",
    "prompts": [
      [
        "与输入文件同名的编辑指令",
        "examples/prompt_en.json#L5"
      ]
    ],
    "results": [
      [
        "油画输入",
        "!examples/0003.png"
      ],
      [
        "动画风格成图",
        "!assets/outputs_en_1024/0003.png"
      ]
    ],
    "cover": "@paper|Turned Head|STYLE TRANSFER",
    "project": "stepfun-ai--step1x-edit",
    "preview": "!assets/outputs_en_1024/0003.png"
  },
  {
    "id": "fugue",
    "project": "fugue",
    "category": "音乐声音",
    "title": "让模型写一首 D 小调三声部赋格",
    "deck": "一条乐曲描述可追到 MIDI、合成音轨和完整乐谱。",
    "evidence": "曲长约 72 秒。沿着乐谱跟听长笛、双簧管和巴松管，检查三个声部在同一曲式中的分工。",
    "process": "基础指令与曲式配置共同生成写 MIDI 的程序。音频和乐谱由 MIDI 后处理得到，项目也记录了编译失败后的重试。",
    "model": "Claude Opus 4.6",
    "prompts": [
      [
        "作曲基础指令",
        "prompts/prompt.md#L1-L20"
      ],
      [
        "赋格曲式设定",
        "prompts/form_instructions.csv#L6"
      ]
    ],
    "results": [
      [
        "播放合成音轨",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/audio/fugue/claude-opus-4-6.mp3"
      ],
      [
        "打开完整乐谱",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/pdf/fugue/claude-opus-4-6.pdf"
      ]
    ],
    "cover": "@reading|Fugue in D minor|FLUTE  ·  OBOE  ·  BASSOON"
  },
  {
    "id": "game-neon-runner",
    "project": "hanifwdyt--claude-code-game-toolkit",
    "category": "完整游戏制作",
    "title": "Neon Runner：二段跳越过霓虹跑道",
    "deck": "一道不断加速的跑道把二段跳、下滑和宝石收集连成一个循环。",
    "evidence": "在浏览器按空格开跑后再跳跃，霓虹角色离开地面，分数和速度同步增长。实测一帧可见 30 分、234 像素/秒及前方绿色宝石。",
    "process": "作者把这款游戏列为 Claude Code 游戏工具包制作的成品样例。工作流指令依次收集游戏概念、约定核心玩法、生成结构并试玩。游戏通过本地静态服务器运行。",
    "model": "Claude Code Game Toolkit",
    "prompts": [
      [
        "游戏制作工作流",
        ".claude/commands/game.md"
      ],
      [
        "游戏设计 Skill",
        ".claude/skills/game-design/SKILL.md"
      ]
    ],
    "results": [
      [
        "成品实现与运行方式",
        "~examples/neon-runner"
      ],
      [
        "固定版本的游戏入口",
        "examples/neon-runner/index.html"
      ]
    ],
    "cover": "game-neon-runner.webp"
  },
  {
    "id": "game-skysprout",
    "project": "dubsopenhub--skysprout",
    "category": "完整游戏制作",
    "title": "SkySprout：在三个世界里收集太阳碎片",
    "deck": "一个头上长叶的角色在草地、洞窟和树冠间跑跳，到各关终点点亮灯笼。",
    "evidence": "洞窟关的截图显示金币轨迹、分层平台和角色状态栏。三个关卡有各自的跳跃路线与配色。",
    "process": "README 保留最初要求，并说明模型在同一会话中用浏览器自检。成品角色和关卡均为项目原创。",
    "prompts": [
      [
        "制作原稿与要求",
        "README.md#one-shot-prompt-game"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://dubsopenhub.github.io/skysprout/"
      ],
      [
        "洞窟关实机截图",
        "!docs/images/skysprout-grotto.png"
      ]
    ],
    "cover": "game-skysprout.webp",
    "model": "GPT-6 Astra · GitHub Copilot CLI"
  },
  {
    "id": "music-orchestral",
    "category": "音乐声音",
    "title": "《山与潮之间》的十五行管弦乐谱",
    "deck": "从一句曲式要求，到近 96 秒的总谱和录音。",
    "evidence": "首页给十五个声部分行。双簧管和中提琴从开头保持活动，小号先休止；录音后段的整体强度明显高于开头。五页总谱和音轨可对读。",
    "process": "基础提示词要求模型用程序创作 MIDI，曲式指令指定风格。作者用同一份 MIDI 导出合成录音与谱面，本站按录音响度绘制封面。",
    "model": "GPT-5.2",
    "prompts": [
      [
        "作曲基础提示词",
        "prompts/prompt.md"
      ],
      [
        "曲式要求",
        "prompts/form_instructions.csv#L9"
      ]
    ],
    "results": [
      [
        "播放录音",
        "!docs/data/20260223_172840__models_17_prompts_11/audio/orchestral/gpt-5.2.mp3"
      ],
      [
        "跟读完整乐谱",
        "docs/data/20260223_172840__models_17_prompts_11/pdf/orchestral/gpt-5.2.pdf"
      ]
    ],
    "cover": "review-orchestral.webp",
    "project": "fugue"
  },
  {
    "id": "docs-chart-zoom",
    "category": "科学数据",
    "title": "放大折线图，读出峰顶的 6,053",
    "deck": "作者自己生成了有标准答案的图，然后让模型挑选局部查看。",
    "evidence": "记录中先给出裁切边界，再保存局部图和读数 6,053；这个数与绘图程序留下的峰值标注相同。",
    "process": "把坐标裁切函数作为工具交给模型，附上图表与待答问题。调用记录能看到模型放大了哪一块。",
    "model": "Claude · 图表裁切",
    "prompts": [
      [
        "提示词与调用",
        "multimodal/crop_tool.ipynb?plain=1#L562-L587"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/multimodal/crop_tool.ipynb"
      ],
      [
        "定位原始输出记录",
        "multimodal/crop_tool.ipynb?plain=1#L714-L739"
      ]
    ],
    "cover": "@math|6,053|CROP / GROUND TRUTH",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "cad-08-centrifugal-impeller",
    "project": "adam-cad--cadam",
    "category": "工程制造",
    "title": "七片弧形叶片的离心叶轮",
    "deck": "从盘面中央抬高的轮毂，追到外缘的七片叶片。",
    "evidence": "旋转预览能看清轮毂通孔和向外弯曲的叶片。可编辑源文件中的叶片数量与盘径，可以和提示词要求的七片、90 毫米逐项对照。",
    "process": "作者归档了设计原文、参数化 OpenSCAD 和由渲染脚本生成的环绕图。",
    "prompts": [
      [
        "完整设计要求",
        "benchmarks/08-centrifugal-impeller.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕成品",
        "!benchmarks/08-centrifugal-impeller.gif"
      ],
      [
        "可编辑模型",
        "benchmarks/08-centrifugal-impeller.scad"
      ]
    ],
    "cover": "review-cad-08-centrifugal-impeller.webp",
    "model": "CADAM · OpenSCAD"
  },
  {
    "id": "comfy-cloud-hat",
    "category": "图像设计",
    "title": "云雾里的一顶礼帽",
    "deck": "让人物头部由云代替，仍留下可以定位帽子和衣领的线索。",
    "evidence": "云团落在米色西装的领口上方，棕色帽檐从云中央露出。黄色领带和单一蓝色天空让变化集中在头部。",
    "process": "提示词同时指定服装、背景和云中可见的帽子，一次生成正面构图。",
    "model": "Kling V3",
    "prompts": [
      [
        "节点 27 的提示词",
        "templates/api_kling_v3_t2i.json#L44"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_kling_v3_t2i.png"
      ]
    ],
    "cover": "@sim|Cloud Hat|KLING V3",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_kling_v3_t2i.png",
    "thumbnail": "!templates/api_kling_v3_t2i-1.webp"
  },
  {
    "id": "train-to-plane-poster",
    "category": "图像设计",
    "title": "在旧海报上把 TRAIN 换成 PLANE",
    "deck": "一条精确的单词替换，能直接在印刷字形和版面上验收。",
    "evidence": "并排比较，海报底部的 SNOW TRAIN 变为 SNOW PLANE。滑雪者的红上衣、蓝色背景和上方标题仍能逐一对齐。",
    "process": "原稿用文件名把一句英文替换指令绑定到输入海报；作者保留相同编号的导出图。",
    "model": "Step1X-Edit",
    "prompts": [
      [
        "与输入文件同名的编辑指令",
        "examples/prompt_en.json#L6"
      ]
    ],
    "results": [
      [
        "海报原图",
        "!examples/0004.jpg"
      ],
      [
        "改字后的海报",
        "!assets/outputs_en_1024/0004.jpg"
      ]
    ],
    "cover": "@paper|Train / Plane|LETTERING EDIT",
    "project": "stepfun-ai--step1x-edit",
    "preview": "!assets/outputs_en_1024/0004.jpg"
  },
  {
    "id": "spatial-cloaked-owl",
    "project": "comfy-org--workflow_templates",
    "category": "三维空间",
    "title": "绕到披风后面，看猫头鹰如何迈步",
    "deck": "一幅拟人猫头鹰的参考图，变成了跨步姿态的立体角色。",
    "evidence": "模型侧面能分清向后扬起的披风和抬起的爪。绕到正面，鸟喙、胸前交叠的手和露在衣摆下的羽毛仍清晰；侧后方还可以看到挎包。",
    "process": "Tripo 节点使用工作流随附的猫头鹰图作为视觉原稿。发布的 GLB 含约 192 万个三角面，可以从输入图以外的角度检查角色轮廓。",
    "prompts": [
      [
        "完整建模工作流",
        "templates/api_tripo3_5_image_to_model.json"
      ],
      [
        "输入图 · 参考",
        "!input/api_tripo3_5_image_to_model_input.png"
      ]
    ],
    "results": [
      [
        "下载成品网格（GLB）",
        "output/api_tripo3_5_image_to_model.glb"
      ]
    ],
    "cover": "@sim|Cloaked Owl|TEXTURED GLB",
    "model": "Tripo 3.5",
    "preview": "!templates/api_tripo3_5_image_to_model-1.webp"
  },
  {
    "id": "ruby-pendant",
    "category": "图像设计",
    "title": "给花丛中的人物添一枚红宝石吊坠",
    "deck": "同一条小范围修改要求，配有输入、模型改写的指令和完成图。",
    "evidence": "看结果表的第一行：吊坠出现在深色上衣上方，画面仍能对照原先的衣型、人物和花丛。表格还保留模型对细链与落点的具体描述。",
    "process": "原始示例图 0000.jpg 配合一句编辑要求送入 Step1X-Edit。样例代码公开思考、反思选项和种子，作者把最终示例放在代码下方。",
    "model": "Step1X-Edit v1.2",
    "prompts": [
      [
        "编辑指令、参数与同页成品",
        "README.md#L148-L176"
      ]
    ],
    "results": [
      [
        "原始输入",
        "!examples/0000.jpg"
      ],
      [
        "作者结果表（第一行）",
        "!assets/v1p2_vis.jpeg"
      ]
    ],
    "cover": "@reading|Ruby Pendant|LOCAL EDIT",
    "project": "stepfun-ai--step1x-edit",
    "preview": "!assets/v1p2_vis.jpeg"
  },
  {
    "id": "music-postmodern",
    "category": "音乐声音",
    "title": "《换台》如何在一分钟里切换风格",
    "deck": "在一页谱里追踪钢琴、弦乐和单簧管的停顿与切入。",
    "evidence": "乐谱把钢琴和弦、弦乐延音与单簧管的短句分开写。约 64 秒的录音有几处明显的强弱切换，和连续的重复音型形成对比。",
    "process": "基础提示词要求模型用程序创作 MIDI，曲式指令指定风格。作者用同一份 MIDI 导出合成录音与谱面，本站按录音响度绘制封面。",
    "model": "Claude Opus 4.6",
    "prompts": [
      [
        "作曲基础提示词",
        "prompts/prompt.md"
      ],
      [
        "曲式要求",
        "prompts/form_instructions.csv#L12"
      ]
    ],
    "results": [
      [
        "播放录音",
        "!docs/data/20260223_172840__models_17_prompts_11/audio/postmodern/claude-opus-4-6.mp3"
      ],
      [
        "跟读完整乐谱",
        "docs/data/20260223_172840__models_17_prompts_11/pdf/postmodern/claude-opus-4-6.pdf"
      ]
    ],
    "cover": "review-postmodern.webp",
    "project": "fugue"
  },
  {
    "id": "sound-highway-horns",
    "project": "comfy-org--workflow_templates",
    "category": "音乐声音",
    "title": "车流底噪之上的喇叭声",
    "deck": "一个很短的环境音提示词，将持续车流与突出的鸣笛放到同一声场。",
    "evidence": "五秒立体声录音开头就有持续底噪，约一秒后出现明显更响的峰群。频谱图能看出持续的背景能量和叠在上面的音调。",
    "process": "工作流指定繁忙公路、车流与喇叭声，并给 ElevenLabs 音效节点设置了五秒时长。",
    "prompts": [
      [
        "查看带参数的提示词节点",
        "templates/api_elevenlabs_text_to_sound_effects.json#L37-L47"
      ]
    ],
    "results": [
      [
        "播放发布的录音",
        "!output/api_elevenlabs_text_to_sound_effects.mp3"
      ]
    ],
    "cover": "sound-highway-horns.webp",
    "model": "ElevenLabs Sound Effects v2"
  },
  {
    "id": "docs-org-chart",
    "category": "文字出版",
    "title": "让组织结构图保留汇报层级",
    "deck": "图上的连线在结构化结果中变成了嵌套的直属下级。",
    "evidence": "成品把总裁 John Smith 的下级按分支列开。营销副总裁 Susan Jones 下面保留两名经理，销售副总裁 Rachel Parker 另起一支，能逐层和图核对。",
    "process": "将组织结构图连同输出格式要求送入视觉模型。原图在前一格，后面完整保存嵌套 JSON。",
    "model": "Claude Vision",
    "prompts": [
      [
        "提示词与调用",
        "multimodal/how_to_transcribe_text.ipynb?plain=1#L474-L498"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/multimodal/how_to_transcribe_text.ipynb"
      ],
      [
        "定位原始输出记录",
        "multimodal/how_to_transcribe_text.ipynb?plain=1#L417-L442"
      ]
    ],
    "cover": "@paper|Direct reports|ORG CHART / JSON",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "comfy-desert-hovercar",
    "category": "图像设计",
    "title": "同一座加油站前的悬浮车",
    "deck": "在保留沙漠加油站构图的前提下更换车辆。",
    "evidence": "输入是绿色肌肉车；成图中橙色流线车身浮在自己的阴影上方。伞状顶棚、立柱和路面位置仍可对应。",
    "process": "编辑指令逐项指定新车的颜色、外形和离地灯光，同时要求保留场景。",
    "model": "Krea 3",
    "prompts": [
      [
        "节点 1 的提示词",
        "templates/api_krea3_image_edit.json#L49"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_krea3_image_edit.png"
      ],
      [
        "绿车与加油站",
        "!input/wide_format_digital_render.png"
      ]
    ],
    "cover": "@sim|Desert Hovercar|KREA 3",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_krea3_image_edit.png"
  },
  {
    "id": "gamebonus-beacon",
    "project": "ethannyakabuski--beacon-breakwater",
    "category": "游戏素材与系统",
    "title": "灯塔救援的第一分钟应该有多少船？",
    "deck": "第五轮迭代把无尽模式的开头改成浅滩与小船，再逐步增加船型和交通压力。",
    "evidence": "发布的规则表和游戏逻辑都给出分钟边界。首分钟只出小艇，60 秒加入帆船，120 秒开始加入货船。作者保留的第五轮无界面测试记录含关卡与界面输入检查结果。",
    "process": "项目给 Codex 的指令限定了本轮要改的三件事：机会图标、直接开始值守和逐渐展开的无尽模式。档案引用玩法规则、实现和验收记录，封面按时间表重绘。",
    "prompts": [
      [
        "给 Codex 的第五轮修改要求",
        "AGENTS.md#L1-L7"
      ],
      [
        "明确各阶段玩法的规则表",
        "docs/ROUND_FIVE.md"
      ]
    ],
    "results": [
      [
        "打开发布版游戏",
        "https://ethannyakabuski.github.io/beacon-breakwater/"
      ],
      [
        "核对无尽模式的时间分段",
        "game/watch.gd#L68-L84"
      ],
      [
        "查看第五轮实际测试结果",
        "docs/ROUND_FIVE_VALIDATION.json"
      ]
    ],
    "cover": "gamebonus-beacon.webp",
    "model": "Codex · Godot 4.5.1"
  },
  {
    "id": "lava-two-references",
    "category": "图像设计",
    "title": "把镜中自拍放进发光的熔岩池",
    "deck": "作者拿自己的自拍和一张幻想场景，测试两张参考图的合成。",
    "evidence": "前后可对照自拍中的人物与第二张图的红色熔岩环。合成图里人物双臂举起，衣服和手臂受到了画面下方的橙光。",
    "process": "提示词指定人物来源、所处位置、动作和光线，调用时按同一顺序传入两张图。",
    "model": "Gemini 2.5 Flash Image",
    "prompts": [
      [
        "提示词与生成步骤",
        "README.md#L110-L124"
      ]
    ],
    "results": [
      [
        "两张输入",
        "!docs/notebooks/gens/composite_max.webp"
      ],
      [
        "合成成图",
        "!docs/notebooks/gens/6HC-aLCQKc3Vz7IP9eeDyAI@0.5x.webp"
      ]
    ],
    "cover": "@paper|Pool of Light|REFERENCE COMPOSITE",
    "project": "gem",
    "preview": "!docs/notebooks/gens/6HC-aLCQKc3Vz7IP9eeDyAI@0.5x.webp"
  },
  {
    "id": "fable-rain-dock",
    "project": "wquguru--fable52-fps-repro",
    "category": "三维空间",
    "title": "雨夜码头：用程序画出锈迹和积水",
    "deck": "一句不准加载图片的限制，落在了每一块钢板、橡胶和木头上。",
    "evidence": "截图里能看到箱身凸起的瓦楞、沿边垂下的铁锈、木托盘和橡胶轮胎。可旋转的展示页、原始提示词和保存的 HTML 都已公开。",
    "process": "作者把材质作为独立实验，要求用程序生成贴图与环境反射，并在提示词中指定了最终文件路径。这里收录的是实验 02。",
    "model": "Fable 5.2 · Three.js",
    "cover": "fable-dock.webp",
    "prompts": [
      [
        "生成材质的原始提示词",
        "prompts/02-materials.md"
      ],
      [
        "配套系统提示词",
        "prompts/builder_system.md"
      ]
    ],
    "results": [
      [
        "打开交互材质展示",
        "https://wquguru.github.io/fable52-fps-repro/demos/02-materials/"
      ],
      [
        "核对固定版本的展示页",
        "demos/02-materials/index.html"
      ],
      [
        "集装箱截图",
        "!docs/screens/02-mat-container.jpg"
      ]
    ]
  },
  {
    "id": "game-neon-merge",
    "project": "lings520--ai-html-games",
    "category": "完整游戏制作",
    "title": "给霓虹 2048 设计三次撤销机会",
    "deck": "一条指令要求保留合并规则、制作动态教程，并限制撤销次数。",
    "evidence": "审阅时用方向键移动，盘面出现 16 和 8 两种方块，得分达到 64。重开和剩余撤销次数一直显示在侧栏。",
    "process": "作者记录了一次生成的提示词、模型设置和规则测试。下载 HTML 即可离线操作。",
    "prompts": [
      [
        "原始制作提示词",
        "neon_2048/README.md#L28-L36"
      ]
    ],
    "results": [
      [
        "下载离线游戏 HTML",
        "!neon_2048/index.html"
      ],
      [
        "合并与撤销的测试",
        "neon_2048/test-game.cjs"
      ]
    ],
    "cover": "game-neon-merge.webp",
    "model": "GPT-6 Astra High"
  },
  {
    "id": "docs-meeting-backlog",
    "category": "文字出版",
    "title": "把一次产品会议整理成 23 张工单",
    "deck": "从会议 PDF、产品需求文档，到已创建的工单，都在同一份记录里。",
    "evidence": "输出保存了 23 条成功创建记录，从 MIS-97 到 MIS-119。需求文档和功能清单也在前面，可沿一条“无障碍合规”需求追到工单。",
    "process": "先从 PDF 转录会议内容，再用需求写作和审核指令形成文档。后续步骤抽取功能并创建工单。",
    "model": "Mistral OCR · Mistral Large",
    "prompts": [
      [
        "提示词与调用",
        "mistral/agents/non_framework/transcript_linearticket_agent/TranscriptToLinearTicketAgent.ipynb?plain=1#L339-L364"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/mistralai/cookbook/blob/76f0c6790b70d7886b23bce9531d595b87ddd84e/mistral/agents/non_framework/transcript_linearticket_agent/TranscriptToLinearTicketAgent.ipynb"
      ],
      [
        "定位原始输出记录",
        "mistral/agents/non_framework/transcript_linearticket_agent/TranscriptToLinearTicketAgent.ipynb?plain=1#L1629-L1654"
      ]
    ],
    "cover": "@paper|Vibe Work|MEETING / 23 ISSUES",
    "project": "mistralai--cookbook"
  },
  {
    "id": "comfy-sky-whale",
    "category": "图像设计",
    "title": "把海里的鲸移到红房子上空",
    "deck": "从一张水下照片取主体，从另一张风景照片取场地。",
    "evidence": "鲸的轮廓出现在山头上方的云层中。低矮的红房子、山坡和前景植被能和第二张输入逐项对照。",
    "process": "同一句指令用两个图像编号分别指鲸和风景，工作流公开了两张输入。",
    "model": "Muse Image 1.0",
    "prompts": [
      [
        "节点 3 的提示词",
        "templates/api_meta_muse_image_image_edit.json#L96"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_meta_muse_image_image_edit.png"
      ],
      [
        "鲸的参考图",
        "!input/deep_blue_whale_swim_scene.png"
      ],
      [
        "房屋与山坡",
        "!input/desert_red_modern_house.png"
      ]
    ],
    "cover": "@paper|Sky Whale|MUSE IMAGE 1.0",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_meta_muse_image_image_edit.png",
    "thumbnail": "!templates/api_meta_muse_image_image_edit-1.webp"
  },
  {
    "id": "game-levelproof-forest",
    "project": "fexx301--levelproof",
    "category": "游戏素材与系统",
    "title": "过河先取火把：森林谜题的一次关卡改造",
    "deck": "同一份简报生成两版关卡，要求玩家穿越河流，取得火把后才能接近宝藏。",
    "evidence": "早期成品是空白底上的浅色通道。改进后的俯视图保留了可走路线，在桥下加了蓝色河水，路旁是夜色里的树木。作者说明真正检查火把的是门锁，龙是提示玩家的场景道具。",
    "process": "作者公开了这道题的逐字原稿、两次成品截图和把自然语言转换为房间、钥匙与门的系统指令。确定性试玩器搜索可达状态，检查出口与卡死情况。",
    "prompts": [
      [
        "森林谜题的文字原稿",
        "README.md#L29-L35"
      ],
      [
        "关卡编译器系统提示词",
        "api/_lib/prompt.ts#L69-L101"
      ]
    ],
    "results": [
      [
        "对照两版成品",
        "README.md#L29-L35"
      ],
      [
        "查看改进后的森林场景",
        "!assets/after-forest.jpg"
      ]
    ],
    "cover": "@sim|The Torch Gate|LEVEL DESIGN",
    "model": "LevelProof · typed level compiler",
    "preview": "!assets/after-forest.jpg"
  },
  {
    "id": "cherry-four-media",
    "category": "图像设计",
    "title": "让两棵樱花树跨越四种画材",
    "deck": "一次生成四格，对照树形、枝条与小径在不同画材里的变化。",
    "evidence": "两棵树在四格里都从小径两侧向中央弯曲。左上色彩厚重，右上留白透气，左下有紫色光晕，右下只靠铅笔线条。",
    "process": "工作流先定义 2×2 网格，再用同一条提示词指定油画、水彩、数字画和铅笔四种画法。",
    "model": "Gemini 3 Pro Image Preview",
    "prompts": [
      [
        "提示词与生成步骤",
        "README.md#L154-L187"
      ]
    ],
    "results": [
      [
        "查看四格原图",
        "!docs/notebooks/gens/9sQnabOuMbyeqtsP7_LXEA.webp"
      ]
    ],
    "cover": "@paper|Four Trees / Two Trees|MATERIAL STUDY",
    "project": "gem",
    "preview": "!docs/notebooks/gens/9sQnabOuMbyeqtsP7_LXEA.webp"
  },
  {
    "id": "sunlight",
    "project": "comic",
    "category": "文字出版",
    "title": "地下城的阳光快递",
    "deck": "两页四格短篇，从分镜提示到角色连续性，再到最后排字。",
    "evidence": "四格共用一个送货角色。对照公开的逐格指令和成品 PDF，能检查发型、衣着与递送物怎样在换镜头后维持连续。",
    "process": "项目将各格生成与文字排版拆开，留下原始提示词及样稿。此处只链接漫画成品。",
    "model": "Comic Sol",
    "prompts": [
      [
        "完整工作流",
        "skills/comic-sol/SKILL.md"
      ],
      [
        "第一格指令",
        "samples/sunlight-courier/prompts/panels/p01-01.txt"
      ],
      [
        "其余分镜",
        "~samples/sunlight-courier/prompts/panels"
      ]
    ],
    "results": [
      [
        "阅读两页漫画",
        "samples/sunlight-courier/exports/sunlight-courier.pdf"
      ]
    ],
    "cover": "@paper|Sunlight Courier|COMIC SOL  /  4 PANELS",
    "preview": "!samples/sunlight-courier/pages/page-001.png"
  },
  {
    "id": "game-single-html-game-bench",
    "project": "chojondocho--single-html-game-bench",
    "category": "完整游戏制作",
    "title": "Sunken Vigil：提灯进入七层疗养院",
    "deck": "同一条单文件游戏要求，在这一版里变成了带提灯的第一人称地牢。",
    "evidence": "游戏保存了七层场景、不同房间布局，以及灯油、体力等状态显示。WebGL2 渲染器、贴图和音频在一个文件内实现。",
    "process": "作者将相同原稿交给多种模型，把每个模型的第一版公开保存。本条审阅的是 Fable 5.2 XHigh 的版本。",
    "prompts": [
      [
        "制作原稿与要求",
        "README.md#prompt-used"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://chojondocho.github.io/single-html-game-bench/claudechat-fable-5-2-xhigh.html"
      ],
      [
        "核对固定版本游戏",
        "claudechat-fable-5-2-xhigh.html"
      ]
    ],
    "cover": "@sim|Sunken Vigil|GAME DESIGN",
    "model": "Claude Fable 5.2 XHigh"
  },
  {
    "id": "docs-cell-datasheet",
    "category": "科学数据",
    "title": "逐项对照一份八页电芯规格书",
    "deck": "把技术规格、设计要求与待验证事项列入同一份报告。",
    "evidence": "成品分别列出标称容量 2500 mAh 和最低容量 2450 mAh，还将需要补证的认证事项单列。数据表、抽取值与报告可互相对照。",
    "process": "先用文档注释模式读取八页 PDF，再将抽出的字段和独立需求清单并入比较提示词。报告是这一运行的初稿。",
    "model": "Mistral OCR · Mistral Medium",
    "prompts": [
      [
        "提示词与调用",
        "mistral/ocr/product_datasheet_analysis/product_datasheet_analysis.ipynb?plain=1#L595-L620"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/mistralai/cookbook/blob/76f0c6790b70d7886b23bce9531d595b87ddd84e/mistral/ocr/product_datasheet_analysis/product_datasheet_analysis.ipynb"
      ],
      [
        "定位原始输出记录",
        "mistral/ocr/product_datasheet_analysis/product_datasheet_analysis.ipynb?plain=1#L682-L707"
      ]
    ],
    "cover": "@paper|INR18650|8-PAGE DATASHEET",
    "project": "mistralai--cookbook"
  },
  {
    "id": "comfy-lunar-flow",
    "category": "图像设计",
    "title": "把一双跑鞋排成技术说明图",
    "deck": "把单张产品图组织成有标题、局部示意和说明栏的展示页。",
    "evidence": "中间的大鞋保留了输入图里浅色鞋面的走向；右侧增加分层示意，左侧有分段标注，底部另有横向数据栏。",
    "process": "编辑节点要求分析参考图的色彩和版式，再生成鞋款的技术展示。条目评审的是版式。",
    "model": "GPT Image 2",
    "prompts": [
      [
        "节点 276 的提示词",
        "templates/api_openai_gpt_image_2_image_edit.json#L144"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_openai_gpt_image_2_image_edit.png"
      ],
      [
        "原始产品图",
        "!input/product_shoe.png"
      ]
    ],
    "cover": "@math|Lunar Flow|GPT IMAGE 2",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_openai_gpt_image_2_image_edit.png",
    "thumbnail": "!templates/api_openai_gpt_image_2_image_edit-1.webp"
  },
  {
    "id": "cad-13-v8-engine",
    "project": "adam-cad--cadam",
    "category": "工程制造",
    "title": "把 V8 发动机的两列气缸装进同一模型",
    "deck": "将曲轴、气缸盖、歧管和皮带轮组装为可编辑的分色模型。",
    "evidence": "红色盖罩、银灰色机体及侧面的管路在环绕图中保持可辨。源文件把曲轴、两排气缸和外围部件拆成可检查的几何模块。",
    "process": "作者归档了设计原文、参数化 OpenSCAD 和由渲染脚本生成的环绕图。",
    "prompts": [
      [
        "完整设计要求",
        "benchmarks/13-v8-engine.md#L3-L7"
      ]
    ],
    "results": [
      [
        "环绕成品",
        "!benchmarks/13-v8-engine.gif"
      ],
      [
        "可编辑模型",
        "benchmarks/13-v8-engine.scad"
      ]
    ],
    "cover": "review-cad-13-v8-engine.webp",
    "model": "CADAM · OpenSCAD"
  },
  {
    "id": "kitten-wardrobe",
    "category": "图像设计",
    "title": "让三只猫各自领到指定的服装",
    "deck": "用一份按左、中、右划分的简报，测试多主体属性是否串位。",
    "evidence": "从左到右能认出牛仔帽与背带裤、浅色长胡须与单片眼镜、紫绿色皮毛与球衣。三只猫并排在同一张床上；严格的眼色条件仍需放大核对。",
    "process": "作者把每只猫的外观列为独立条目，然后统一指定姿势、室内场景和光线。",
    "model": "Gemini 2.5 Flash Image",
    "prompts": [
      [
        "提示词与生成步骤",
        "README.md#L85-L108"
      ]
    ],
    "results": [
      [
        "查看三猫合照",
        "!docs/notebooks/gens/s57haPv7FsOumtkP1e_mqQM.webp"
      ]
    ],
    "cover": "@paper|Left / Centre / Right|ATTRIBUTE BINDING",
    "project": "gem",
    "preview": "!docs/notebooks/gens/s57haPv7FsOumtkP1e_mqQM.webp"
  },
  {
    "id": "mix-controlnets",
    "category": "图像设计",
    "title": "让姿态骨架和涂鸦共同控制一幅画",
    "deck": "一张骨架图安排人物，一张线稿安排骑滑板车的猫。",
    "evidence": "控制图把站立骨架放在左侧，右侧画出猫和滑板车。成图在同一构图里保留两个主体、车把和双轮；工作流 JSON 中可以找到两类控制模型和完整文本节点。",
    "process": "这是官方模板库保留的 Mixing ControlNets 样例。README 用它解释工作流首轮输出与缩略图的对应关系。许可针对模板，模型和图像素材按各自来源处理。",
    "model": "ComfyUI · ControlNet",
    "prompts": [
      [
        "完整节点工作流",
        "archived/mixing_controlnets.json"
      ],
      [
        "作者的输入输出对应说明",
        "README.md#L102-L110"
      ]
    ],
    "results": [
      [
        "骨架与线稿",
        "!archived/mixing_controlnets-2.webp"
      ],
      [
        "最终画面",
        "!archived/mixing_controlnets-1.webp"
      ]
    ],
    "cover": "@sim|Two Controls|POSE + SCRIBBLE",
    "project": "comfy-org--workflow_templates",
    "preview": "!archived/mixing_controlnets-1.webp"
  },
  {
    "id": "spatial-masked-armour",
    "project": "comfy-org--workflow_templates",
    "category": "三维空间",
    "title": "用四个方向拼出覆面的甲士",
    "deck": "把正面、左右侧和背面各放进独立输入节点。",
    "evidence": "约 191 万个三角面的成品中，浅色面具与深色层甲保持分明。侧面可见肩甲的厚度，腰下分片与双腿之间保留空隙。可以把模型转到任意一个参考视角并排核对。",
    "process": "工作流把四张不同方向的图送进 Tripo 多视图建模节点，再保存 GLB。原仓库同时提供这四份视觉输入。",
    "prompts": [
      [
        "完整建模工作流",
        "templates/api_tripo3_5_multiview_to_model.json"
      ],
      [
        "输入图 · 正面",
        "!input/api_tripo3_5_multiview_to_model_front.png"
      ],
      [
        "输入图 · 左",
        "!input/api_tripo3_5_multiview_to_model_left.png"
      ],
      [
        "输入图 · 背面",
        "!input/api_tripo3_5_multiview_to_model_back.png"
      ],
      [
        "输入图 · 右",
        "!input/api_tripo3_5_multiview_to_model_right.png"
      ]
    ],
    "results": [
      [
        "下载成品网格（GLB）",
        "output/api_tripo3_5_multiview_to_model.glb"
      ]
    ],
    "cover": "@sim|Four Views / One Figure|TEXTURED GLB",
    "model": "Tripo 3.5",
    "preview": "!templates/api_tripo3_5_multiview_to_model-1.webp"
  },
  {
    "id": "docs-funding-table",
    "category": "科学数据",
    "title": "从十二篇报道提取融资轮次",
    "deck": "区分本轮融资、累计融资和估值，才能读懂一条融资消息。",
    "evidence": "记录显示 12 篇文章处理完毕。以 Pinecone 为例，输出将本轮融资一亿美元、累计融资 1.38 亿美元、估值 7.5 亿美元分别放入不同字段。",
    "process": "模式模板约束公司与融资字段。管道读取公开报道、运行抽取模型、解析字典，并保留输入链接。",
    "model": "NuExtract · Haystack",
    "prompts": [
      [
        "提示词与调用",
        "notebooks/en/information_extraction_haystack_nuextract.ipynb?plain=1#L288-L306"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/huggingface/cookbook/blob/b23df069425fe24cd9a38f8a86c5cb9e163917a0/notebooks/en/information_extraction_haystack_nuextract.ipynb"
      ],
      [
        "定位原始输出记录",
        "notebooks/en/information_extraction_haystack_nuextract.ipynb?plain=1#L721-L746"
      ]
    ],
    "cover": "@paper|Funding rounds|12 ARTICLES",
    "project": "huggingface--cookbook"
  },
  {
    "id": "comfy-mortar-study",
    "category": "三维空间",
    "title": "从墙面照片提取错缝砖纹",
    "deck": "把不均匀的墙面照片整理成正视、照明均匀的材质图。",
    "evidence": "成品保留了灰褐色砖面、浅色砂浆及隔行交错的竖缝。与输入相比，泛白的竖向水迹减弱了。",
    "process": "图生材质节点接收原墙照片，指令要求保留错缝砌法、去除透视，并采用均匀光照。",
    "model": "Patina",
    "prompts": [
      [
        "节点 31 的提示词",
        "templates/api_patina_material_i2m.json#L432"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/api_patina_material_i2m.png"
      ],
      [
        "原墙面照片",
        "!input/patina_brick_wall.jpg"
      ]
    ],
    "cover": "@math|Mortar Study|PATINA",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_patina_material_i2m.png"
  },
  {
    "id": "sound-afterhours",
    "project": "comfy-org--workflow_templates",
    "category": "音乐声音",
    "title": "深夜街灯下的三十秒灵魂乐",
    "deck": "把 72 BPM、Rhodes 电钢琴、鼓刷与四行英文歌词交给同一个音乐节点。",
    "evidence": "成品是一段 48 kHz 双声道录音，长 30 秒。左右声道并非重复声轨；可把段落的强弱变化与作者标出的主歌、副歌歌词并排检查。",
    "process": "Pika 音乐节点把风格描述和歌词分成两个输入。工作流固定种子 42，并关闭纯器乐选项。",
    "prompts": [
      [
        "查看带参数的提示词节点",
        "templates/api_pika_music.json#L37-L49"
      ]
    ],
    "results": [
      [
        "播放发布的录音",
        "!output/api_pika_music.mp3"
      ]
    ],
    "cover": "sound-afterhours.webp",
    "model": "Pika Music"
  },
  {
    "id": "flux-recursive-meme",
    "category": "图像设计",
    "title": "一台机器人在给自己画梗图",
    "deck": "短到只剩一个递归笑话的输入，由提示词扩写流程完成场景细节。",
    "evidence": "机器人正对一块蓝色大屏幕，屏幕里层层堆叠缩小的梗图。对话气泡和画面上下两端的字幕让递归关系有了叙事顺序。",
    "process": "作者把初始句、扩写模式和示例输出列在同一段文档里。具体改写后的长提示没有刊出。",
    "model": "FLUX.2 [dev]",
    "prompts": [
      [
        "提示词与生成步骤",
        "docs/flux2_with_prompt_upsampling.md#L25-L52"
      ]
    ],
    "results": [
      [
        "查看递归梗图",
        "!assets/t2i_upsample_example.png"
      ]
    ],
    "cover": "@paper|Inception|PROMPT UPSAMPLING",
    "project": "black-forest-labs--flux2",
    "preview": "!assets/t2i_upsample_example.png"
  },
  {
    "id": "fable-kuzushi",
    "project": "pixijs--open-games",
    "category": "游戏素材与系统",
    "title": "KUZUSHI：一帧看懂七连击",
    "deck": "作者留下了智能体修改游戏时要读的规则、设计说明和逐帧截图流程。",
    "evidence": "在灰色庭院的成品截图中，白色箭头、红色弧线、径向速度线与七连击计数同时可见。试玩与截图都来自发布游戏的项目。",
    "process": "游戏首次提交就包含 AGENTS.md。它要求修改画面前核对设计规范、用固定步进抓图。收录材料是项目内的智能体指令，不含最初聊天记录。",
    "model": "Fable 5.2 · Opus · PixiJS",
    "cover": "fable-kuzushi.webp",
    "prompts": [
      [
        "项目给智能体的指令",
        "kuzushi/AGENTS.md"
      ],
      [
        "逐帧截图流程",
        "kuzushi/scripts/README.md"
      ]
    ],
    "results": [
      [
        "试玩 KUZUSHI",
        "https://goodstuff.pixijs.io/kuzushi/"
      ],
      [
        "七连击成品截图",
        "!kuzushi/screenshot.webp"
      ]
    ]
  },
  {
    "id": "gamebonus-neuro",
    "project": "romangalaxys10-spec--neuro-quest",
    "category": "完整游戏制作",
    "title": "把五种小测验装进一个 HTML 文件",
    "deck": "给儿童设计的单页脑力游戏，结合本地存档、星级奖励和按表现调节的难度。",
    "evidence": "实测固定版本，从游戏卡进入 Pattern Pulse 后，页面显示第 1/5 轮、图案序列和四个备选答案。主页将得分、连续天数、已玩局数分别统计。",
    "process": "制作手记摘录了最初的需求，并逐项解释单文件、面向儿童和长期保存等约束。作品同时公开了实现和原版主页截图。",
    "prompts": [
      [
        "制作手记中的提示词摘录与约束",
        "MAKING_OF.md#L18-L32"
      ]
    ],
    "results": [
      [
        "试玩 Neuro Quest",
        "https://claw.rommark.dev/blog/neuro-quest/"
      ],
      [
        "对照作者的主页截图",
        "!img/screenshot-home.png"
      ],
      [
        "检查单文件实现",
        "index.html"
      ]
    ],
    "cover": "gamebonus-neuro.webp",
    "model": "GLM-5.2"
  },
  {
    "id": "docs-geometry-translation",
    "category": "文字出版",
    "title": "让几何教材换语言，公式仍能排版",
    "deck": "译稿把斯洛文尼亚语叙述换成英语，同时保留 LaTeX 的标签和数学符号。",
    "evidence": "成品开头的章节标签 osn9Geom 与示例原文一致。圆与圆盘的定义旁仍保存公式、索引和交叉引用命令，可以逐段检查。",
    "process": "先按段落切分原始教材，再把译文示范、命令保留要求和源文本放进提示词。此处展示笔记本内保存的样章。",
    "model": "GPT-4o",
    "prompts": [
      [
        "提示词与调用",
        "examples/book_translation/translate_latex_book.ipynb?plain=1#L638-L663"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/openai/openai-cookbook/blob/dfd760b4de0bd175b51ad05b9b5260c36dfea09c/examples/book_translation/translate_latex_book.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/book_translation/translate_latex_book.ipynb?plain=1#L151-L176"
      ]
    ],
    "cover": "@reading|Osnove geometrije|SLOVENE / ENGLISH",
    "project": "cookbook"
  },
  {
    "id": "comfy-cosmos-at-dusk",
    "category": "图像设计",
    "title": "让秋英的薄花瓣接住夕阳",
    "deck": "用花瓣、茎和光线方向描写自然场景。",
    "evidence": "前景几朵白花的花瓣有透光边缘，细茎在下方交错，远处花朵化成一层金色光斑。",
    "process": "正向编码节点写入花的品种、花瓣质感和黄昏色温，经 Lens 文生图生成。",
    "model": "Lens",
    "prompts": [
      [
        "节点 3 的提示词",
        "templates/image_lens_t2i.json#L578"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_lens_t2i.png"
      ]
    ],
    "cover": "@math|Cosmos at Dusk|LENS",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_lens_t2i.png",
    "thumbnail": "!templates/image_lens_t2i-1.webp"
  },
  {
    "id": "game-monochrome-snake",
    "project": "lings520--ai-html-games",
    "category": "完整游戏制作",
    "title": "给黑白像素贪吃蛇做一块手机方向盘",
    "deck": "原始提示词指定灰阶画面，后续迭代解决窄屏方向键挤出的问题。",
    "evidence": "点击开始后，24 × 24 棋盘进入游戏状态。黑白网格上能辨认蛇与食物，旁边保留计分、暂停和四向操作。",
    "process": "原稿与后续布局修正记录一同公开，还可以查看作者对转向、碰撞和输入缓冲的测试。",
    "prompts": [
      [
        "初始游戏提示词",
        "pixel_snake/README.md#L25-L31"
      ]
    ],
    "results": [
      [
        "下载离线游戏 HTML",
        "!pixel_snake/index.html"
      ],
      [
        "查看移动规则测试",
        "pixel_snake/test-game.cjs"
      ]
    ],
    "cover": "game-monochrome-snake.webp",
    "model": "OpenAI Codex · GPT-6"
  },
  {
    "id": "sailor-net",
    "category": "图像设计",
    "title": "自然光下给渔网打结的人",
    "deck": "把镜头高度、天气、动作和质感写成一份人物摄影简报。",
    "evidence": "成图中渔网的绳结穿过前景，水手低头时条纹上衣折叠到腰间，狗贴着他的手肘坐在船上。皮肤、衣料和绳网呈现不同的颗粒感。",
    "process": "生成段落指定 35 毫米胶片的观感、50 毫米镜头、中近景和柔和的海岸日光。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L200-L220"
      ]
    ],
    "results": [
      [
        "查看水手肖像",
        "!images/photorealism.png"
      ]
    ],
    "cover": "@paper|Net Work|PORTRAIT",
    "project": "cookbook",
    "preview": "!images/photorealism.png"
  },
  {
    "id": "valley",
    "project": "cookbook",
    "category": "图像设计",
    "title": "线稿里的山谷日出",
    "deck": "一张儿童画般的线稿，如何定住一幅写实风景的透视。",
    "evidence": "对照河流的弯道、地平线和右侧树冠的位置。材质与光照变成照片质感，几处最容易走样的空间关系仍能辨认。",
    "process": "作者把草图作为编辑输入，明确要求守住布局、比例、透视，再由模型决定合理的光照与材质。拖动档案中的分界线即可对照两图。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "Notebook · 草图转成片",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L561-L582"
      ]
    ],
    "results": [
      [
        "输入线稿",
        "!images/drawings.png"
      ],
      [
        "原尺寸成图",
        "!images/realistic_valley.png"
      ]
    ],
    "cover": "valley.webp"
  },
  {
    "id": "game-local-llm",
    "project": "christiantracy--local-llm",
    "category": "完整游戏制作",
    "title": "本地模型搭起的三维打砖块球场",
    "deck": "用一个球场检验球拍移动、碰撞和计分能否联动。",
    "evidence": "作者的三维测试给此版本 9.6 分（满分 10）。报告公开逐项核对结果，可与原始游戏、指令要求直接比较。",
    "process": "本地模型按照 Three.js 版本及游戏规格输出单个 HTML。测试台以代码审查及浏览器探针检查实现。",
    "prompts": [
      [
        "制作原稿与要求",
        "breakout-3d/prompt.md"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://christiantracy.github.io/local-llm/breakout-3d/models/qwen3-8-RIDGE/"
      ],
      [
        "逐项浏览评审结果",
        "breakout-3d/report.md"
      ]
    ],
    "cover": "@sim|Brick Court|GAME DESIGN",
    "model": "qwen3-8-RIDGE · Three.js"
  },
  {
    "id": "docs-bison-narration",
    "category": "音乐声音",
    "title": "给雪原上的野牛配一段自然纪录片旁白",
    "deck": "视频画面、解说文稿和可播放录音保存在同一个工作流里。",
    "evidence": "笔记本从原片读出 618 帧，成稿讲到狼群围住野牛以及同伴赶来。最后一格内嵌 WAV，可以听到句子的停顿并与文字比对。",
    "process": "从视频抽帧生成纯旁白，再通过语气、节奏和停顿指令合成音频。公开原稿分别保留视觉与语音两个阶段。",
    "model": "GPT · OpenAI TTS",
    "prompts": [
      [
        "提示词与调用",
        "examples/GPT_with_vision_for_video_understanding.ipynb?plain=1#L179-L204"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/openai/openai-cookbook/blob/dfd760b4de0bd175b51ad05b9b5260c36dfea09c/examples/GPT_with_vision_for_video_understanding.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/GPT_with_vision_for_video_understanding.ipynb?plain=1#L218-L237"
      ]
    ],
    "cover": "@reading|On the snow|618 FRAMES / NARRATION",
    "project": "cookbook"
  },
  {
    "id": "comfy-two-colour-light",
    "category": "图像设计",
    "title": "用青光和橙底分出针织纹理",
    "deck": "用互补光色同时刻画一个人的侧脸和高领毛衣。",
    "evidence": "青绿色从镜片一直铺到毛衣上，橙底沿脸颊和肩线勾出轮廓。近处仍能看清粗针织纹。",
    "process": "原稿用文字指定仰头的人物、深绿色高领和时尚摄影的光线。",
    "model": "LongCat Image",
    "prompts": [
      [
        "节点 4 的提示词",
        "templates/image_longcat_text_to_image.json#L246"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_longcat_text_to_image.png"
      ]
    ],
    "cover": "@reading|Two-Colour Light|LONGCAT IMAGE",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_longcat_text_to_image.png",
    "thumbnail": "!templates/image_longcat_text_to_image-1.webp"
  },
  {
    "id": "kicad-audio-remote",
    "project": "blwfish--kicad-mcp",
    "category": "工程制造",
    "title": "从音频遥控器固件到双层布线图",
    "deck": "把软件接口落实为原理图和一块 80 × 65 毫米的控制板。",
    "evidence": "原理图与 PCB 视图成对发布。可以对照电路分组、集中的布线区与四角安装孔；作者标注双层、29 个元件。",
    "process": "提示词要求读取本地固件并设计对应 PCB。公开记录保留了指令和两张成品图，固件路径以占位符表示。",
    "prompts": [
      [
        "作者的制板请求",
        "docs/examples/audio-remote/README.md#L3-L5"
      ]
    ],
    "results": [
      [
        "原理图",
        "!docs/examples/audio-remote/schematic.png"
      ],
      [
        "PCB 布线图",
        "!docs/examples/audio-remote/pcb.png"
      ]
    ],
    "cover": "review-kicad-audio-remote.webp",
    "model": "KiCad MCP"
  },
  {
    "id": "cat-home-comic",
    "category": "文字出版",
    "title": "主人出门后，猫的四格小剧场",
    "deck": "只用门、沙发和猫的姿态，让四个静止瞬间连成一个故事。",
    "evidence": "第一格主人背身离开，第二格门锁发出 CLICK。第三格猫摊在沙发上，最后一格又端坐门边，同一只条纹猫贯穿四格。",
    "process": "原稿逐格指定离开、试探、放松和归位。成图采用两行两列，阅读顺序可从动作对照。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L336-L355"
      ]
    ],
    "results": [
      [
        "查看整页四格",
        "!images/comic-reel.png"
      ]
    ],
    "cover": "@paper|Click|FOUR-PANEL COMIC",
    "project": "cookbook",
    "preview": "!images/comic-reel.png"
  },
  {
    "id": "depth-tigers",
    "category": "图像设计",
    "title": "把沙发上的两只猫换成老虎",
    "deck": "只写两个英文单词，让深度条件守住两只动物的空间关系。",
    "evidence": "并排看输入和输出：两只动物依然分居画面两侧，右侧头部朝下，背景仍是红色软垫。条纹、毛色和头部外形随提示词变化。",
    "process": "教程公开正向与负向文本、图像输入以及 0.7 编辑强度。未额外传入深度图时，管线会先从输入图估计深度。源照片和成图在作者文档中查看。",
    "model": "Stable Diffusion 2 Depth",
    "prompts": [
      [
        "提示词与编辑调用",
        "docs/source/en/using-diffusers/depth2img.md#L32-L46"
      ]
    ],
    "results": [
      [
        "上游输入与输出对照",
        "docs/source/en/using-diffusers/depth2img.md#L37-L46"
      ],
      [
        "官方可视化教程",
        "https://huggingface.co/docs/diffusers/using-diffusers/depth2img"
      ]
    ],
    "cover": "@paper|Two Tigers|DEPTH-GUIDED EDIT",
    "project": "huggingface--diffusers"
  },
  {
    "id": "spatial-lucky-cat",
    "project": "comfy-org--workflow_templates",
    "category": "三维空间",
    "title": "给举着糖串的招财猫补一个背面",
    "deck": "工作流先生成相反视角，再从二维照片建立雕像。",
    "evidence": "橙色猫爪捧着横向的红色糖串。转动 50 万三角面的成品，可检查猫耳、肚皮和从背面伸出的尾巴；这些轮廓使侧视图也能读出姿势。",
    "process": "作者把前视图传入 Qwen 多角度图像编辑，摄像机方位设为 180 度，然后接入混元建模节点。生成的背面来自模型推断。",
    "prompts": [
      [
        "完整建模工作流",
        "templates/templates_shane_single_image_to_3d_model.json"
      ],
      [
        "输入图 · 正面",
        "!input/lucky_cat_sculpture_front.png"
      ]
    ],
    "results": [
      [
        "下载成品网格（GLB）",
        "output/templates_shane_single_image_to_3d_model.glb"
      ]
    ],
    "cover": "@sim|Lucky Cat / Reverse View|TEXTURED GLB",
    "model": "Qwen Image Edit · Hunyuan3D",
    "preview": "!templates/templates_shane_single_image_to_3d_model-1.webp"
  },
  {
    "id": "docs-summary-lengths",
    "category": "文字出版",
    "title": "同一篇长文，形成四种详略",
    "deck": "不换原文，只改变切分粒度，观察内容能保留到什么程度。",
    "evidence": "四次运行分别得到 235、2,529、4,336 和 6,742 个 token。最短与最长的成稿均保存下来，可检查末段有关人工智能与文学的论述如何展开。",
    "process": "程序按详略参数控制分段数量，每段使用摘要指令，最后合并。笔记本还保存了增加格式要求后的版本。",
    "model": "GPT-4 Turbo",
    "prompts": [
      [
        "提示词与调用",
        "examples/Summarizing_long_documents.ipynb?plain=1#L212-L237"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/openai/openai-cookbook/blob/dfd760b4de0bd175b51ad05b9b5260c36dfea09c/examples/Summarizing_long_documents.ipynb"
      ],
      [
        "定位原始输出记录",
        "examples/Summarizing_long_documents.ipynb?plain=1#L494-L519"
      ]
    ],
    "cover": "docs-summary-lengths.webp",
    "project": "cookbook"
  },
  {
    "id": "comfy-timeless-vintage",
    "category": "文字出版",
    "title": "做一张像旧目录的电商首页",
    "deck": "把导航、主广告、分类入口和订单广告排进同一张方形画面。",
    "evidence": "米色纸底上，复古汽车和模特占据主广告位；中间一排圆形分类缩略图与底部邮购广告各自成行。",
    "process": "原稿规定年代、网格和印刷纸质感，工作流还带有把设计要求扩写为详细描述的节点。",
    "model": "Ming Image 0.2 Design",
    "prompts": [
      [
        "节点 80 的提示词",
        "templates/image_ming_image_01_design_t2i.json#L136"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_ming_image_01_design_t2i.png"
      ]
    ],
    "cover": "@reading|Timeless Vintage|MING IMAGE 0.2 DESIGN",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_ming_image_01_design_t2i.png",
    "thumbnail": "!templates/image_ming_image_01_design_t2i-1.webp"
  },
  {
    "id": "sound-greensleeves-europa",
    "project": "joaocarvalho1000--audio-as-code",
    "category": "音乐声音",
    "title": "在木卫二听《绿袖子》",
    "deck": "冰月天文台的一句编曲设想，让特雷门琴和高八度竖笛接过古曲旋律。",
    "evidence": "对照版约 59 秒，改编版约 73 秒。成品谱的两条旋律轨各有 36 个音符，另有竖琴、低音吉他和钟琴，共五轨 151 个音符。",
    "process": "作者公开了给智能体的工作流，以及该作品的具体 brief、配器和 82 BPM 设置。项目将传统旋律的公版谱源与新合成的录音单独署名。",
    "prompts": [
      [
        "改编 brief 与配器配置",
        "examples/classic_reimaginations.py#L69-L79"
      ],
      [
        "给作曲智能体的工作流",
        "skills/audio-as-code/SKILL.md"
      ],
      [
        "作者的制作与谱源说明",
        "README.md#L59-L65"
      ]
    ],
    "results": [
      [
        "试听五轨改编",
        "https://audioascode.com/music/classic-greensleeves-reimagined/classic-greensleeves-reimagined-preview.mp3"
      ],
      [
        "对照原编曲录音",
        "https://audioascode.com/music/classic-greensleeves/classic-greensleeves-preview.mp3"
      ],
      [
        "打开可编辑五轨乐谱",
        "https://audioascode.com/music/classic-greensleeves-reimagined/classic-greensleeves-reimagined.json"
      ]
    ],
    "cover": "sound-greensleeves-europa.webp",
    "model": "Audio as Code · AI arrangement"
  },
  {
    "id": "market-ui",
    "category": "图像设计",
    "title": "把农贸市场装进一张手机界面图",
    "deck": "把摊主、特价商品、地点和时间压进一个小屏幕。",
    "evidence": "手机外框内先是带小图的摊主列表，中间两张并排的特色商品卡，下面有地址与营业时间。标题、清单和卡片各有清楚的视觉层级。",
    "process": "提示词以信息清单定义页面，并约束白色背景、自然配色和手机外框。成品是一张静态界面稿。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L379-L398"
      ]
    ],
    "results": [
      [
        "查看手机界面稿",
        "!images/ui_farmers_market.png"
      ]
    ],
    "cover": "@paper|Today’s Market|MOBILE UI",
    "project": "cookbook",
    "preview": "!images/ui_farmers_market.png"
  },
  {
    "id": "ink",
    "project": "ink",
    "category": "游戏素材与系统",
    "title": "让盲测玩家走出 Ink and Echo",
    "deck": "AI 玩家读界面、记笔记、下指令，公开记录可逐回合回放。",
    "evidence": "这局记录了 18 个回合、5 个里程碑和 4 个房间。逐回合可以看到玩家根据哪条信息采取下一步。",
    "process": "收录对象是 AI 玩家完成的游玩记录。文字冒险由人创作，玩家与游戏分别使用 Sonnet 4.5 和 Haiku 4.5。",
    "model": "Claude Sonnet 4.5",
    "prompts": [
      [
        "玩家提示模板",
        "evals/llmplayer.ts"
      ]
    ],
    "results": [
      [
        "阅读逐回合实录",
        "https://playintra.win/playthroughs/ink-and-echo-2026-07-27-03-05-43.html"
      ],
      [
        "核对本局存档",
        "https://github.com/ianb/intra-game/blob/bd9a9e99c5f975a888309eb6967e2c0523d91ee9/evals/quests/ink-and-echo-2026-07-27-03-05-43.yaml#L1-L22"
      ]
    ],
    "cover": "@reading|Ink & Echo|PLAYTHROUGH  /  18 TURNS"
  },
  {
    "id": "game-godot-pixel-fx",
    "project": "kasperzackgames--chatgpt-pixel-effects",
    "category": "游戏素材与系统",
    "title": "在 Godot 中触发逐帧像素特效",
    "deck": "把生成的动图对齐、减色和切图，做成按空格就能触发的场景。",
    "evidence": "明黄的中心和红色外沿组成上升的火云，地面留下灰色烟尘。精灵图集给出各帧，示例场景再加入照明和相机震动。",
    "process": "作者公开了动图和重打光的两份提示词，并说明如何把生成帧对齐到同一地面基线。",
    "prompts": [
      [
        "生成动图的原稿",
        "PROMPT.md"
      ],
      [
        "场景重打光原稿",
        "RELIGHT-PROMPT.md"
      ]
    ],
    "results": [
      [
        "查看特效预览",
        "!example/preview.gif"
      ],
      [
        "逐帧图集",
        "!example/explosion_sheet.png"
      ],
      [
        "Godot 示例工程",
        "~godot"
      ]
    ],
    "cover": "game-godot-pixel-fx.webp",
    "model": "ChatGPT · Godot 4"
  },
  {
    "id": "docs-bottle-copy",
    "category": "文字出版",
    "title": "给同一只水瓶写三种产品文案",
    "deck": "一个产品简报分出技术说明、生活方式和日常实用三种写法。",
    "evidence": "作者保存了三个成稿。技术版按瓶体、保温层、瓶盖分节；日常使用版则按温度、耐用性与携带场景组织段落，结构差异可以直接比较。",
    "process": "协调提示词先决定不同写法与任务，再把各份简报交给工作提示词。目录展示文案结构，产品性能宣称属于示例文案。",
    "model": "Claude",
    "prompts": [
      [
        "提示词与调用",
        "patterns/agents/orchestrator_workers.ipynb?plain=1#L457-L482"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/patterns/agents/orchestrator_workers.ipynb"
      ],
      [
        "定位原始输出记录",
        "patterns/agents/orchestrator_workers.ipynb?plain=1#L254-L279"
      ]
    ],
    "cover": "@reading|One bottle|THREE EDITORIAL BRIEFS",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "comfy-the-ice-cream-van",
    "category": "图像设计",
    "title": "让出租车变成街边冰淇淋车",
    "deck": "用一条对象替换指令维持整条街的视角。",
    "evidence": "黄色轿车的位置出现粉色厢式车，服务窗透出暖光。身后的蓝橙色招牌和行人仍沿原来的人行道排列。",
    "process": "编辑原稿指定出租车、粉色车身、服务窗和路边侧视位置，另外提供了原街景。",
    "model": "MiniMax H3",
    "prompts": [
      [
        "节点 43 的提示词",
        "templates/image_minimax_h3_image_edit.json#L907"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_minimax_h3_image_edit.png"
      ],
      [
        "黄色出租车",
        "!input/vintage_yellow_taxi.png"
      ]
    ],
    "cover": "@reading|The Ice-Cream Van|MINIMAX H3",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_minimax_h3_image_edit.png"
  },
  {
    "id": "game-summer-festival",
    "project": "starknightt--summer-festival",
    "category": "完整游戏制作",
    "title": "夏日祭：把捞金鱼做成街边小游戏",
    "deck": "在海滨小镇逛摊、和摊主交谈，再进入摊位各自的小游戏。",
    "evidence": "捞金鱼时视角切到水池上方，可以看到鱼、纸网和盛放金鱼的碗。回到街上又切回角色视角。作者另有街头对话和烟花的实机图。",
    "process": "作者依次公开了交给 Claude Code 的原稿。角色和摊位用 Blender 脚本制作，运行中的画面和自动玩家用于检查任务。",
    "prompts": [
      [
        "制作原稿与要求",
        "PROMPTS.md"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://starknightt.github.io/summer-festival/"
      ],
      [
        "捞金鱼实机画面",
        "!media/02-goldfish.jpg"
      ]
    ],
    "cover": "@sim|Summer Festival|GAME DESIGN",
    "model": "Claude Code · Three.js",
    "preview": "!media/02-goldfish.jpg"
  },
  {
    "id": "arcade-motorcycle",
    "category": "图像设计",
    "title": "从街机标题页借来一辆像素摩托",
    "deck": "一张太空街机标题页作为风格参考，生成一个全新的骑手。",
    "evidence": "原图的饱和蓝、橙、红在成图里落到头盔、夹克与排气火花上。轮胎圆弧和车把都保留了清楚的像素阶梯。",
    "process": "作者只用一句编辑指令，要求借用原图的画风，并将人物和摩托放在白色背景上。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L436-L454"
      ]
    ],
    "results": [
      [
        "街机风格输入",
        "!images/pixels.png"
      ],
      [
        "像素骑手成图",
        "!images/motorcycle.png"
      ]
    ],
    "cover": "@paper|Arcade Rider|STYLE REFERENCE",
    "project": "cookbook",
    "preview": "!images/motorcycle.png"
  },
  {
    "id": "instrument-multiview",
    "category": "三维空间",
    "title": "换一个视角，还能认出同一个乐器部位吗",
    "deck": "把鼓面、鼓颈、箱鼓和吉他先化成四个字母，再拿去另一张照片中定位。",
    "evidence": "第一轮输出四个坐标。第二张照片里，模型把 a、b、d 标注在新位置，并把 c 记为出框。已执行的 Notebook 保存了两轮坐标及叠加点标记的画面，可以检查是否真的落在目标上。",
    "process": "第二次调用同时接收第一视图、第一轮坐标、新视图和判定可见性的提示词。示例展示跨视角对应，没有输出三维网格。",
    "model": "Gemini · spatial understanding",
    "prompts": [
      [
        "两轮原稿与已执行输出",
        "examples/Spatial_understanding_3d.ipynb"
      ]
    ],
    "results": [
      [
        "查看第二视图的坐标与叠图",
        "https://colab.research.google.com/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/examples/Spatial_understanding_3d.ipynb#scrollTo=nBJgJTWmWhrn"
      ]
    ],
    "cover": "new-instrument-multiview.webp",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "mechanism-strandbeest",
    "project": "jonfermin--cadsmith",
    "category": "工程制造",
    "title": "一根曲轴驱动六条连杆腿",
    "deck": "六条腿共用一根三拐曲轴，分别在不同相位落脚。",
    "evidence": "彩色连杆构成三对可区分的腿。作者把步幅和抬脚高度分别与 67.8 毫米和 22.5 毫米的独立校验值比较，测试源码可查。",
    "process": "项目的智能体指令将这份装配脚本列作对应机构的工作流范例。作品提交署有 Claude 协作，作者另行给出运动学测试。",
    "prompts": [
      [
        "机构工作流与范例入口",
        ".claude/skills/make-mechanism/SKILL.md#L46"
      ],
      [
        "原始作品提交",
        "https://github.com/JonFermin/cadsmith/commit/e4b3e9ddfb2581b88dea12aefc8ccaadc1de2637"
      ]
    ],
    "results": [
      [
        "装配渲染",
        "!docs/img/strandbeest.png"
      ],
      [
        "参数化装配",
        "examples/showcase/strandbeest.py"
      ],
      [
        "运动学检验",
        "tests/test_showcase.py#L69"
      ]
    ],
    "cover": "review-mechanism-strandbeest.webp",
    "model": "Claude Opus 5.5 · cadsmith"
  },
  {
    "id": "docs-paper-registers",
    "category": "文字出版",
    "title": "把一篇研究论文写成童读摘要、食谱和诗",
    "deck": "同一份论文输入，被按章节分别改写给不同读者。",
    "evidence": "保存的三个输出块一一对应三种要求：摘要用“做自己的老师”解释自我纠错，方法变成食谱步骤，结果则以分行诗收尾。",
    "process": "把论文 PDF 和三条文体要求一起交给模型，再用标签分隔成稿，方便对照同一篇论文的不同章节。",
    "model": "Claude",
    "prompts": [
      [
        "提示词与调用",
        "misc/pdf_upload_summarization.ipynb?plain=1#L115-L132"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/misc/pdf_upload_summarization.ipynb"
      ],
      [
        "定位原始输出记录",
        "misc/pdf_upload_summarization.ipynb?plain=1#L163-L188"
      ]
    ],
    "cover": "@reading|One paper|ABSTRACT / RECIPE / VERSE",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "comfy-plush-meadow",
    "category": "图像设计",
    "title": "让玩具狐狸跳出包装画面",
    "deck": "用天空、草地和字标给手工毛绒玩具做一张包装正面图。",
    "evidence": "狐狸四肢离地，手里握着小花，腹部和尾巴有清晰绒毛；白边蘑菇、纸飞机与上下两行字围住主体。",
    "process": "文生图原稿写入玩具材质、悬浮姿势、草地及标题排版。",
    "model": "MiniMax H3 Image",
    "prompts": [
      [
        "节点 23 的提示词",
        "templates/image_minimax_h3_image_t2i.json#L178"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_minimax_h3_image_t2i.png"
      ]
    ],
    "cover": "@math|Plush Meadow|MINIMAX H3 IMAGE",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_minimax_h3_image_t2i.png",
    "thumbnail": "!templates/image_minimax_h3_image_t2i-1.webp"
  },
  {
    "id": "spatial-hk-wok",
    "project": "apekshik--anyscene",
    "category": "三维空间",
    "title": "把香港大排档的炉火装进三维场景",
    "deck": "从雨后街边摊的说明，一直追到每一口炒锅的道具提示词。",
    "evidence": "作者的渲染特写里，两只锅嵌在金属炉灶上。左边锅铲向上翘起，锅底火焰照亮侧沿；右边锅口半隐在蒸汽中。道具清单分别描述锅体、炒饭和工具的形状与材质。",
    "process": "开放工作流先规划摊位与照明，为道具生成参考图并转为模型，再由 Blender 脚本放置并取景。仓库保留场景说明、道具指令、摄影机路径和最终渲染图。",
    "prompts": [
      [
        "作者的场景简报",
        "scenes/hk-dai-pai-dong/brief.md"
      ],
      [
        "逐件道具的提示词",
        "scenes/hk-dai-pai-dong/assets.json"
      ],
      [
        "制作工作流",
        "SKILL.md"
      ]
    ],
    "results": [
      [
        "查看场景渲染",
        "!docs/media/hk.jpg"
      ],
      [
        "核对摄影机路径",
        "scenes/hk-dai-pai-dong/shots.json"
      ]
    ],
    "cover": "@film|Hong Kong / After Rain|BLENDER SCENE",
    "model": "Claude Code · Blender",
    "preview": "!docs/media/hk.jpg"
  },
  {
    "id": "museum-try-on",
    "category": "图像设计",
    "title": "在展厅里试穿三件衣物",
    "deck": "一张人物照加三张商品照，要求衣服换掉，动作和背景延续。",
    "evidence": "成图中能辨认米色西装外套、白色内搭和灰色长靴。对照原照，人物交臂的手势、展厅雕像和墙上的画仍在对应位置。",
    "process": "原稿要求保留人物比例和镜头，按提供的衣物参考匹配穿着方式、阴影与环境色。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L494-L516"
      ]
    ],
    "results": [
      [
        "人物原图",
        "!images/woman_in_museum.png"
      ],
      [
        "外套参考",
        "!images/jacket.png"
      ],
      [
        "内搭参考",
        "!images/tank_top.png"
      ],
      [
        "靴子参考",
        "!images/boots.png"
      ],
      [
        "试穿成图",
        "!images/outfit.png"
      ]
    ],
    "cover": "@paper|Museum Fitting|FOUR INPUTS",
    "project": "cookbook",
    "preview": "!images/outfit.png"
  },
  {
    "id": "estate",
    "project": "chatdev",
    "category": "科学数据",
    "title": "从成交记录到房产图册",
    "deck": "同一组房地产数据，被分成关系图、年度趋势和分区比较。",
    "evidence": "作者动图中可辨认成交与估值的参考线、年度中位数、城镇小多图和密度热图，可以逐图检查呈现的问题。",
    "process": "README 将任务、工作流系列与结果配对。基础与增强配置均有公开，作者未注明该动图使用的具体变体，输入 CSV 也未随样例发布。",
    "model": "ChatDev",
    "prompts": [
      [
        "任务与成品对应",
        "README.md#L293"
      ],
      [
        "基础工作流",
        "yaml_instance/data_visualization_basic.yaml"
      ],
      [
        "增强工作流",
        "yaml_instance/data_visualization_enhanced_v3.yaml"
      ]
    ],
    "results": [
      [
        "观看图册动图",
        "!assets/cases/data_analysis/data_analysis.gif"
      ]
    ],
    "cover": "estate.webp"
  },
  {
    "id": "game-tiny-planet",
    "project": "starknightt--tiny-planet",
    "category": "三维空间",
    "title": "Tiny Planet：沿着昼夜交界步行",
    "deck": "在同一个小行星上切换步行和飞行，寻找村庄与灯塔。",
    "evidence": "太空视角里，海岸、云团和入夜的半球处在同一个球面上。从地面走向昼夜交界，光照会逐渐变化。",
    "process": "原稿指定步行与飞行、球面世界和并行分工。作者记录了 Fable 集成各系统、Opus 分别制作地形和森林的过程。",
    "prompts": [
      [
        "制作原稿与要求",
        "PROMPT.md"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://starknightt.github.io/tiny-planet/"
      ],
      [
        "太空视角截图",
        "!media/from-space.jpg"
      ]
    ],
    "cover": "game-tiny-planet.webp",
    "model": "Claude Fable 5.2 · Opus 5.5"
  },
  {
    "id": "docs-minstack-revision",
    "category": "科学数据",
    "title": "在代码审稿后修好最小值栈的空栈行为",
    "deck": "首稿、审阅意见和修订后的代码按顺序保存在一次运行记录里。",
    "evidence": "审阅器指出 pop 在空栈上静默返回，getMin 返回 None。修订稿为两种情况显式抛出 IndexError，同时保留了用辅助栈查最小值的结构。",
    "process": "生成提示词负责编码，评审提示词单独检查正确性、复杂度与文档。入选依据是两稿间可以核对的修订。",
    "model": "Claude",
    "prompts": [
      [
        "提示词与调用",
        "patterns/agents/evaluator_optimizer.ipynb?plain=1#L239-L264"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/patterns/agents/evaluator_optimizer.ipynb"
      ],
      [
        "定位原始输出记录",
        "patterns/agents/evaluator_optimizer.ipynb?plain=1#L96-L121"
      ]
    ],
    "cover": "@math|MinStack|DRAFT / REVIEW / REVISION",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "comfy-through-the-wheel",
    "category": "图像设计",
    "title": "从自行车轮里看见院子",
    "deck": "把车轮置于极近的前景，让院里的动作在辐条之间发生。",
    "evidence": "轮圈围出弧形边框，暖光沿车轮下缘亮起。院里的两名人物、白墙与木门形成更远的一层。",
    "process": "图像条件节点接收有明确比例的场景说明，并把近景车轮、院落与人物分开描述。",
    "model": "MiniMax H3",
    "prompts": [
      [
        "节点 24 的提示词",
        "templates/image_p_h3_t2i.json#L172"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_p_h3_t2i.png"
      ]
    ],
    "cover": "@math|Through the Wheel|MINIMAX H3",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_p_h3_t2i.png",
    "thumbnail": "!templates/image_p_h3_t2i-1.webp"
  },
  {
    "id": "mechanism-delta-robot",
    "project": "jonfermin--cadsmith",
    "category": "工程制造",
    "title": "让三角并联机器人的平台保持水平",
    "deck": "三组上臂通过六根连杆共同定位末端平台。",
    "evidence": "成品图里，三角顶架、对称的细连杆和底部平台能逐件辨认。作者的运动测试单独检查最大电机载荷，报告 0.233 N·m。",
    "process": "项目的智能体指令将这份装配脚本列作对应机构的工作流范例。作品提交署有 Claude 协作，作者另行给出运动学测试。",
    "prompts": [
      [
        "机构工作流与范例入口",
        ".claude/skills/make-mechanism/SKILL.md#L51"
      ],
      [
        "原始作品提交",
        "https://github.com/JonFermin/cadsmith/commit/e4b3e9ddfb2581b88dea12aefc8ccaadc1de2637"
      ]
    ],
    "results": [
      [
        "装配渲染",
        "!docs/img/delta_robot.png"
      ],
      [
        "参数化装配",
        "examples/showcase/delta_robot.py"
      ],
      [
        "运动学检验",
        "tests/test_showcase.py#L103"
      ]
    ],
    "cover": "review-mechanism-delta-robot.webp",
    "model": "Claude Opus 5.5 · cadsmith"
  },
  {
    "id": "sunset-billboard",
    "category": "图像设计",
    "title": "把洗发水瓶放上落日公路广告牌",
    "deck": "产品照与一行指定文案成为整个公路场景的视觉中心。",
    "evidence": "广告牌左半边是原照的粉橙色瓶子，右半边能读到完整的 Fresh and clean。板面支架、道路和远处夕阳建立了可信的尺度。",
    "process": "提示词规定文案只出现一次，要求粗体无衬线和高对比度，并将产品照作为编辑输入。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L683-L706"
      ]
    ],
    "results": [
      [
        "产品原照",
        "!images/shampoo.png"
      ],
      [
        "广告牌成图",
        "!images/billboard.png"
      ]
    ],
    "cover": "@paper|Fresh and Clean|OUTDOOR AD",
    "project": "cookbook",
    "preview": "!images/billboard.png"
  },
  {
    "id": "cat-dog-story",
    "category": "动态影像",
    "title": "三幅分镜，剪成猫狗追逐的有声短片",
    "deck": "从猫狗玩耍的主题，生成分场描述、旁白与插图，再剪成影片。",
    "evidence": "Notebook 保存三张实际输出的插图和一份内嵌 MP4：猫狗从花园追到蘑菇屋，再滑进彩虹滑梯下的水池。可以把每场印出的文本与相应图片、旁白对照。",
    "process": "结构化提示词生成三段故事；图像模型绘制各场景，音频接口生成旁白，MoviePy 将静帧和音轨剪接。原例是带声音的插画分镜片。",
    "model": "Gemini · Imagen · MoviePy",
    "prompts": [
      [
        "故事提示、逐场生成和剪辑",
        "examples/Animated_Story_Video_Generation_gemini.ipynb"
      ]
    ],
    "results": [
      [
        "播放 Notebook 保存的 MP4",
        "https://colab.research.google.com/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/examples/Animated_Story_Video_Generation_gemini.ipynb#scrollTo=pVXq-rjvegMa"
      ]
    ],
    "cover": "new-cat-dog-story.webp",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "spatial-night-console",
    "project": "apekshik--anyscene",
    "category": "三维空间",
    "title": "在夜班任务控制室点亮一排绿屏",
    "deck": "虚构航天机构的场景简报写明层级地面、示波器和发光按键。",
    "evidence": "渲染图中，中央显示器周围分布实体仪表、旋钮和方形按键，后排屏幕在暗处发绿。道具原稿分别指定单屏、双屏和示波器控制台，空间清单保留三层地台的高度。",
    "process": "作者按工作流为道具生成图像和三维模型，再用 Blender 搭建房间、放置控制台、处理光源。发布材料含场景简报、逐件道具指令与摄影机配置。",
    "prompts": [
      [
        "作者的场景简报",
        "scenes/mission-control-1970s/brief.md"
      ],
      [
        "逐件道具的提示词",
        "scenes/mission-control-1970s/assets.json"
      ],
      [
        "制作工作流",
        "SKILL.md"
      ]
    ],
    "results": [
      [
        "查看场景渲染",
        "!docs/media/mc.jpg"
      ],
      [
        "核对摄影机路径",
        "scenes/mission-control-1970s/shots.json"
      ]
    ],
    "cover": "@film|Mission Control / Night Shift|BLENDER SCENE",
    "model": "Claude Code · Blender",
    "preview": "!docs/media/mc.jpg"
  },
  {
    "id": "docs-tip-ledger",
    "category": "科学数据",
    "title": "哪位服务员收的小费最多？",
    "deck": "一个自然语言问题要跨两张示例数据表才能回答。",
    "evidence": "保存的执行记录给出 Michael Watts 和 5.67 美元。收据样本中的 0.24 与 5.43 两笔小费可以加回这个总数。",
    "process": "工作流给智能体列出 receipts 和 waiters 的字段，要求用查询结果回答。原始行、工具执行轨迹与最后答案一起保留。",
    "model": "Qwen2.5-72B-Instruct · smolagents",
    "prompts": [
      [
        "提示词与调用",
        "notebooks/en/agent_text_to_sql.ipynb?plain=1#L738-L748"
      ]
    ],
    "results": [
      [
        "查看已运行的笔记本",
        "https://nbviewer.org/github/huggingface/cookbook/blob/b23df069425fe24cd9a38f8a86c5cb9e163917a0/notebooks/en/agent_text_to_sql.ipynb"
      ],
      [
        "定位原始输出记录",
        "notebooks/en/agent_text_to_sql.ipynb?plain=1#L391-L416"
      ]
    ],
    "cover": "docs-tip-ledger.webp",
    "project": "huggingface--cookbook"
  },
  {
    "id": "comfy-sandstone-passage",
    "category": "图像设计",
    "title": "用一袭白裙量出峡谷的尺度",
    "deck": "把纤小人物放进流动的砂岩曲面之间。",
    "evidence": "画面下部的白衣人物把两侧岩壁的尺寸衬得很大。斜射光在左壁和地面形成连续的暖色弧线。",
    "process": "正向提示词同时指定人物背向、衣料、峡谷表面和超现实建筑感。",
    "model": "PixelDiT",
    "prompts": [
      [
        "节点 6 的提示词",
        "templates/image_pixeldit_t2i.json#L888"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_pixeldit_t2i.png"
      ]
    ],
    "cover": "@sim|Sandstone Passage|PIXELDIT",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_pixeldit_t2i.png",
    "thumbnail": "!templates/image_pixeldit_t2i-1.webp"
  },
  {
    "id": "game-summer-cycle-vr",
    "project": "starknightt--summer-cycle-vr",
    "category": "三维空间",
    "title": "夏日骑行：坐着控制一辆 VR 自行车",
    "deck": "车把、花篮、车铃和手势控制出现在同一个第一人称视野。",
    "evidence": "骑行图中双手扶住车把，花篮与前轮对准乡间道路。仓库还保存了下车步行的机位、入夜前后的街景。",
    "process": "公开稿保留原骑行游戏的要求，同时标注风格引用做过编辑，列出后续追加的玩法。VR 版针对坐姿与手部追踪。",
    "prompts": [
      [
        "制作原稿与要求",
        "PROMPT.md"
      ]
    ],
    "results": [
      [
        "打开游戏",
        "https://starknightt.github.io/summer-cycle-vr/"
      ],
      [
        "第一人称实机截图",
        "!media/05-first-person.jpg"
      ]
    ],
    "cover": "game-summer-cycle-vr.webp",
    "model": "Three.js · WebXR"
  },
  {
    "id": "toy-plane-pack",
    "category": "图像设计",
    "title": "给一架玩具螺旋桨飞机做吸塑包装",
    "deck": "同一份提示词同时规定玩具的轮廓、塑料罩和节日版题字。",
    "evidence": "透过透明罩能看见红黄机身、机轮与前置螺旋桨。包装顶部红色饰带和浅色题字与机体颜色呼应，塑料反光让内外两层清楚分开。",
    "process": "笔记本分别定义产品描述和版次文案，再把两项插入完整摄影与包装简报。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L1065-L1109"
      ]
    ],
    "results": [
      [
        "查看包装成图",
        "!images/christmas_collectible_toy_airplane.png"
      ]
    ],
    "cover": "@paper|Christmas Memories|TOY PACKAGING",
    "project": "cookbook",
    "preview": "!images/christmas_collectible_toy_airplane.png"
  },
  {
    "id": "coffee",
    "project": "cookbook",
    "category": "图像设计",
    "title": "让咖啡机剖面图换一种语言",
    "deck": "先画清磨豆与加热的流路，再保留图形并翻译标注。",
    "evidence": "英文、西文两张成品都已发布。可以比较两张剖面图的零件位置、标注引线和文字，直接看第二轮保留了哪些结构。",
    "process": "生成阶段用文字列出零件，翻译阶段把上一张信息图作为图像输入。此例展示排版和编辑效果。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "生成指令与翻译指令",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L117-L182"
      ]
    ],
    "results": [
      [
        "英文信息图",
        "!images/infographic_coffee_machine.png"
      ],
      [
        "西文信息图",
        "!images/infographic_coffee_machine_sp.png"
      ]
    ],
    "cover": "coffee.webp"
  },
  {
    "id": "motion-snake-detective",
    "project": "comfy-org--workflow_templates",
    "category": "动态影像",
    "title": "给蛇侦探剪一段八十年代片头",
    "deck": "风衣和软呢帽贯穿街头、办公室和片名卡三个镜头。",
    "evidence": "约十秒的成片先在街上交代盘起的蛇身，再切到办公桌旁的半身特写。末尾的日落剪影和英文片名把角色介绍收成一段完整的片头。",
    "process": "节点中的文字要求拍一部八十年代侦探剧，由穿风衣的巨蛇破案。工作流把文本交给 FLUX 视频节点，再将结果保存为 MP4。",
    "prompts": [
      [
        "节点里的原始提示词",
        "templates/api_bfl_flux3_t2v.json#L70"
      ]
    ],
    "results": [
      [
        "播放作者成片",
        "!output/api_bfl_flux3_t2v.mp4"
      ]
    ],
    "cover": "@film|Snake Detective|MOVING IMAGE",
    "model": "FLUX.3",
    "preview": "!templates/api_bfl_flux3_t2v-1.webp"
  },
  {
    "id": "docs-harp-descent",
    "category": "音乐声音",
    "title": "《Luminous Descent》：竖琴的流动与停顿",
    "deck": "一条竖琴题目生成了约 72 秒的音轨与一页谱。",
    "evidence": "谱首连续分解音型占据整行，中段出现竖直叠起的和弦，结尾收束为长时值。可以对照乐谱观察密度怎样变化。",
    "process": "实验把乐器题目接在同一套 MIDI 作曲指令后，再把演奏数据转成音轨与谱面。",
    "model": "Claude Opus 4.6",
    "prompts": [
      [
        "作曲基础指令",
        "prompts/prompt.md#L1-L20"
      ],
      [
        "乐器与曲式要求",
        "prompts/form_instructions.csv#L4"
      ]
    ],
    "results": [
      [
        "打开完整乐谱",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/pdf/harp-piece/claude-opus-4-6.pdf"
      ],
      [
        "播放合成音轨",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/audio/harp-piece/claude-opus-4-6.mp3"
      ]
    ],
    "cover": "@reading|Luminous Descent|SOLO HARP",
    "project": "fugue"
  },
  {
    "id": "comfy-moonlit-oculus",
    "category": "图像设计",
    "title": "把圆形天窗里的白天换成满月",
    "deck": "保留舞者和舞台的构图，将建筑空间改为月夜。",
    "evidence": "参考图中蓝天和树冠在成图里变成夜空、满月和树影。舞者站在同一圆台上，光池偏冷，仍照出她的轮廓。",
    "process": "编辑节点指定天窗、月亮与银蓝光源，并以白天拍摄的同一空间为参考。",
    "model": "Qwen Image 2.1 Turbo",
    "prompts": [
      [
        "节点 459 的提示词",
        "templates/image_qwen_image_2_1_turbo_image_edit.json#L169"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_qwen_image_2_1_turbo_image_edit.png"
      ],
      [
        "日间舞台",
        "!input/ballet_dancer_photography_minimalist_architecture.png"
      ]
    ],
    "cover": "@math|Moonlit Oculus|QWEN IMAGE 2.1 TURBO",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_qwen_image_2_1_turbo_image_edit.png",
    "thumbnail": "!templates/image_qwen_image_2_1_turbo_image_edit-1.webp"
  },
  {
    "id": "game-quasar-saz",
    "project": "cleak--quasar-saz",
    "category": "完整游戏制作",
    "title": "Quasar Saz：把一串乱键译成音乐街机",
    "deck": "让模型把一只狗按出的字母、数字和重复符号解释成角色、节奏和关卡。",
    "evidence": "实机图中，主角、音符和红色首领的血条处在同一个可读的战斗界面。作者保留最初的 v1.0，以及后续由人修复操作问题的 v1.1。",
    "process": "作者公开了原始字符、逐项解释、约束提示词的节选与项目给 Claude 的实施规则。完整系统提示词未逐字公布。",
    "prompts": [
      [
        "制作原稿与要求",
        "README.md#the-concept"
      ],
      [
        "给 Claude 的实施与测试指令",
        "CLAUDE.md"
      ]
    ],
    "results": [
      [
        "下载作者的修订版",
        "https://github.com/cleak/quasar-saz/releases/tag/v1.1"
      ],
      [
        "首领关的实机截图",
        "!docs/screenshot_20260219_154704.png"
      ]
    ],
    "cover": "@sim|Quasar Saz|GAME DESIGN",
    "model": "Claude Code · Godot",
    "preview": "!docs/screenshot_20260219_154704.png"
  },
  {
    "id": "forest-book-continuation",
    "category": "文字出版",
    "title": "绿兜帽小英雄的第二幅插画",
    "deck": "先画角色定稿，再把定稿当作冬日救援场景的参考图。",
    "evidence": "两幅图都保留了绿兜帽、棕靴、腰带与脸部比例。第二幅让人物在倒木旁俯身，环境从暖色林地变为积雪树林。",
    "process": "第一条指令建立人物和画材，第二条明确读取首幅输出，要求延续同一角色并改变季节和动作。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "第一幅插画的原稿",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L1142-L1179"
      ],
      [
        "续篇的编辑指令",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L1204-L1243"
      ]
    ],
    "results": [
      [
        "角色首图",
        "!images/childrens_book_illustration_1.png"
      ],
      [
        "积雪树林续篇",
        "!images/childrens_book_illustration_2.png"
      ]
    ],
    "cover": "@paper|Forest Friend|TWO ILLUSTRATIONS",
    "project": "cookbook",
    "preview": "!images/childrens_book_illustration_2.png"
  },
  {
    "id": "orthocenter",
    "category": "科学数据",
    "title": "一条辅助线如何补全垂心证明",
    "deck": "从两条已知高线出发，追踪语言模型提出的辅助点，再读完九步证明。",
    "evidence": "日志保留了初次推导未解、模型建议在 AC 与 BD 的交点添加 E，以及符号求解器据此推出 AD ⟂ BC 的全过程。九个编号步骤可逐项复核。",
    "process": "题目以几何领域语言提供，程序将 H 规范化为 D，并构造模型输入。模型提出辅助构造后，符号系统完成推导。封面是本站按题目条件重绘的示意图。题目与文档适用 CC BY 4.0，代码适用 Apache-2.0。",
    "model": "AlphaGeometry",
    "prompts": [
      [
        "原始题目",
        "examples.txt#L1-L2"
      ],
      [
        "实际送入模型的前缀与回答",
        "README.md#L227-L241"
      ]
    ],
    "results": [
      [
        "核对九步证明",
        "README.md#L247-L275"
      ]
    ],
    "cover": "orthocenter.webp",
    "project": "google-deepmind--alphageometry"
  },
  {
    "id": "motion-cloud-on-a-string",
    "project": "comfy-org--workflow_templates",
    "category": "动态影像",
    "title": "牵一朵会让天色变暗的云",
    "deck": "粉色旅馆的对称庭院保持不动，让云的形状和光线承担叙事。",
    "evidence": "开头白云跟着小人物横穿庭院；约三秒处，云团变成深灰，整座庭院也暗下来。结尾云恢复白色，前后色温的变化可在同一机位比较。",
    "process": "节点提示词规定红线、漂浮高度、云的连续状态以及院子的光照变化。工作流使用单个文生视频节点，作者随库发布约五秒的成片。",
    "prompts": [
      [
        "节点里的原始提示词",
        "templates/api_flux3_max_t2v.json#L35"
      ]
    ],
    "results": [
      [
        "播放作者成片",
        "!output/api_flux3_max_t2v.mp4"
      ]
    ],
    "cover": "@film|Cloud on a String|MOVING IMAGE",
    "model": "FLUX.3 Max",
    "preview": "!templates/api_flux3_max_t2v-1.webp"
  },
  {
    "id": "docs-quartet-hour",
    "category": "音乐声音",
    "title": "《Liminal Hour》：四件弦乐器的进入顺序",
    "deck": "相同的作曲系统收到弦乐四重奏要求，留下四行总谱和音轨。",
    "evidence": "谱面明确标出两把小提琴、中提琴和大提琴。开头大提琴先进入，上方声部留有休止；第二组谱表可同时追踪四条线。",
    "process": "实验把四重奏题目与基础作曲指令结合。模型生成演奏数据，作者发布了据此产生的合成录音和 PDF。",
    "model": "Claude Opus 4.6",
    "prompts": [
      [
        "作曲基础指令",
        "prompts/prompt.md#L1-L20"
      ],
      [
        "乐器与曲式要求",
        "prompts/form_instructions.csv#L8"
      ]
    ],
    "results": [
      [
        "打开完整乐谱",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/pdf/string-quartet/claude-opus-4-6.pdf"
      ],
      [
        "播放合成音轨",
        "https://sara-fish.github.io/llm-musical-self-expression/data/20260223_172840__models_17_prompts_11/audio/string-quartet/claude-opus-4-6.mp3"
      ]
    ],
    "cover": "@reading|Liminal Hour|FOUR STRING PARTS",
    "project": "fugue"
  },
  {
    "id": "comfy-still-in-the-crowd",
    "category": "图像设计",
    "title": "慢门人群里一张清晰的脸",
    "deck": "用清晰人物和拖影人流在同一张街头肖像里表现不同速度。",
    "evidence": "白色西装和回头的面部边缘清楚，前景两侧的行人有方向性模糊，中间的街道一直通向远处。",
    "process": "原稿描述慢门效果、人物位置和白色服装，工作流另有扩写图像描述的步骤。",
    "model": "SenseNova U1.6",
    "prompts": [
      [
        "节点 64 的提示词",
        "templates/image_sensenova_u16_t2i.json#L2102"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_sensenova_u16_t2i.png"
      ]
    ],
    "cover": "@sim|Still in the Crowd|SENSENOVA U1.6",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_sensenova_u16_t2i.png",
    "thumbnail": "!templates/image_sensenova_u16_t2i-1.webp"
  },
  {
    "id": "motion-ink-on-traffic",
    "project": "comfy-org--workflow_templates",
    "category": "动态影像",
    "title": "让二维人物走进实拍车流",
    "deck": "粗墨线画的小工人和交通锥，与摄影质感的街道处在同一镜头。",
    "evidence": "前段卡车和摩托车经过时，橙色交通锥角色仍保持平涂轮廓，巨大手掌落在白色车顶附近。镜头向上跟到戴橙帽的人脸，再回到街面，二维角色始终容易区分。",
    "process": "长提示词按秒描述运镜，并分别规定卡通角色的线条、遮挡和背景车流。作者用 Magi 2 节点生成约五秒的视频。",
    "prompts": [
      [
        "节点里的原始提示词",
        "templates/api_magi2_t2v.json#L77"
      ]
    ],
    "results": [
      [
        "播放作者成片",
        "!output/api_magi2_t2v.mp4"
      ]
    ],
    "cover": "@film|Ink in Traffic|MOVING IMAGE",
    "model": "Magi 2",
    "preview": "!templates/api_magi2_t2v-1.webp"
  },
  {
    "id": "kitchen-wood-chairs",
    "category": "图像设计",
    "title": "在同一间厨房里换掉餐椅",
    "deck": "把局部家具替换的要求交给一张日常厨房照片。",
    "evidence": "并排看两幅图，玻璃餐桌、吊灯、冰箱和窗格稳定地充当参照，桌旁的白色壳椅换成棕色木椅，地板上仍能看到椅腿的投影。",
    "process": "编辑指令明确指定木材，并要求保留原有镜头、室内照明和其他物体。",
    "model": "GPT Image 1.5",
    "prompts": [
      [
        "提示词与生成步骤",
        "examples/multimodal/image-gen-1.5-prompting_guide.ipynb?plain=1#L954-L975"
      ]
    ],
    "results": [
      [
        "厨房原照",
        "!images/kitchen.jpeg"
      ],
      [
        "木椅成图",
        "!images/kitchen-chairs.png"
      ]
    ],
    "cover": "@paper|Wood for White|INTERIOR EDIT",
    "project": "cookbook",
    "preview": "!images/kitchen-chairs.png"
  },
  {
    "id": "mascot",
    "project": "nano",
    "category": "图像设计",
    "title": "让同一只香蕉去度假",
    "deck": "从同一角色底图出发，一个去躺吊床，一个去冲浪。",
    "evidence": "对比两个场景中的脸型、笑容、黄色材质与肢体。两幅成品对应两个独立分支，并且作者交代了母版的筛选。",
    "process": "作者从五个角色候选中选定母版，再调整底色。两个场景分别从该底图派生。",
    "model": "Nano Banana 2.1",
    "prompts": [
      [
        "角色母版",
        "assets/prompts/mascot-base.txt"
      ],
      [
        "调整底图",
        "assets/prompts/mascot-carbon-background.txt"
      ],
      [
        "吊床分支",
        "assets/prompts/gallery-mascot-hammock.txt"
      ],
      [
        "冲浪分支",
        "assets/prompts/gallery-mascot-surf.txt"
      ]
    ],
    "results": [
      [
        "吊床成品",
        "!assets/gallery/mascot-hammock.jpg"
      ],
      [
        "冲浪成品",
        "!assets/gallery/mascot-surf.jpg"
      ]
    ],
    "cover": "mascot-surf.jpg"
  },
  {
    "id": "comfy-floral-silhouette",
    "category": "图像设计",
    "title": "给一束花穿上蓝夹克",
    "deck": "以帽檐和衣领固定人像外形，把面部留给花束。",
    "evidence": "宝蓝帽檐下没有眼鼻，白花、绿叶和橙色花瓣填满脸与颈部；亮面蓝夹克让肩线清楚可辨。",
    "process": "正向提示词把双重曝光、无五官剪影、植物与蓝色服饰写在同一场景描述中。",
    "model": "Z-Image INT8",
    "prompts": [
      [
        "节点 67 的提示词",
        "templates/image_z_image_int8.json#L563"
      ]
    ],
    "results": [
      [
        "查看作者成图",
        "!output/image_z_image_int8.png"
      ]
    ],
    "cover": "@reading|Floral Silhouette|Z-IMAGE INT8",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/image_z_image_int8.png",
    "thumbnail": "!templates/image_z_image_int8-1.webp"
  },
  {
    "id": "openevolve-circles",
    "category": "科学数据",
    "title": "把 26 个圆装进单位正方形",
    "deck": "一段构造程序、两阶段提示词和可复查的评分记录一起交付。",
    "evidence": "记录给出第 206 次迭代的半径总和 2.635977394746595。可以把最佳程序送入作者的验证器，分别检查圆之间是否相交、是否越界和总半径。",
    "process": "第一阶段探索不同排布，第二阶段要求改进构造。作者保存了问题描述、系统指令、评估器和报告者的最佳程序。",
    "model": "OpenEvolve",
    "prompts": [
      [
        "探索阶段的系统指令",
        "examples/circle_packing/config_phase_1.yaml#L22-L43"
      ],
      [
        "第二阶段指令",
        "examples/circle_packing/config_phase_2.yaml"
      ]
    ],
    "results": [
      [
        "最佳构造程序",
        "examples/circle_packing/best_program.py"
      ],
      [
        "原始评分记录",
        "examples/circle_packing/best_program_info.json"
      ],
      [
        "复验步骤与口径",
        "examples/circle_packing/README.md#L185-L207"
      ]
    ],
    "cover": "@math|26 circles|GEOMETRY  /  OPTIMIZATION",
    "project": "algorithmicsuperintelligence--openevolve"
  },
  {
    "id": "comfy-across-the-meadow",
    "category": "动态影像",
    "title": "把白马奔跑的背景换成草场",
    "deck": "用同一段马匹运动测试视频场景替换。",
    "evidence": "约五秒的片段里，白马从左向右奔跑，腿部步态不断变化，背景的绿色条带沿水平方向掠过。",
    "process": "视频编辑工作流读入 horse_running.mp4；文字只要求把海面背景换成草地，并保留奔跑的马。",
    "model": "Capybara v0.1",
    "prompts": [
      [
        "节点 44 的提示词",
        "templates/video_capybara_v0_1_video_edit.json#L721"
      ]
    ],
    "results": [
      [
        "播放成片",
        "!output/video_capybara_v0_1_video_edit.mp4"
      ]
    ],
    "cover": "@film|Across the Meadow|CAPYBARA V0.1",
    "project": "comfy-org--workflow_templates",
    "preview": "!templates/video_capybara_v0_1_video_edit-1.webp"
  },
  {
    "id": "poster",
    "project": "poster",
    "category": "文字出版",
    "title": "把 SegDINO3D 研究排成三栏海报",
    "deck": "从论文结构提取到信息布局，最终成品保留了图表与流程图。",
    "evidence": "项目列明这张会议海报是系统样例。成品的大标题下按三栏排列，中央的柱状图和下方流程图可与论文章节逐块核对。",
    "process": "开放的是项目的分析指令与排版工作流，作者未附本次运行的完整逐轮日志。论文插图只在原站查看。",
    "model": "Any2Poster",
    "prompts": [
      [
        "论文分析指令",
        "any2poster/stages/analyze_stage.py#L90-L138"
      ],
      [
        "图表提示模板",
        "any2poster/prompts/__init__.py"
      ],
      [
        "样稿与系统对应",
        "README.md#L15-L17"
      ]
    ],
    "results": [
      [
        "查看会议海报原稿",
        "assets/aaai_poster6.png"
      ]
    ],
    "cover": "@math|SegDINO3D|RESEARCH POSTER  /  3 COLUMNS"
  },
  {
    "id": "comfy-paper-flight",
    "category": "动态影像",
    "title": "跟着纸飞机掠过楼群",
    "deck": "用一个飞行中的纸形轮廓带动从俯拍到侧倾的视角。",
    "evidence": "开场向下看见楼顶，折纸形轮廓出现在高楼间。结尾地平线已经倾斜，夕阳映在掠过的建筑侧面。",
    "process": "文字指定从摩天楼释放纸飞机以及追随它的相机，工作流同时给出生成和超分支路。",
    "model": "HunyuanVideo 1.5",
    "prompts": [
      [
        "节点 44 的提示词",
        "templates/video_hunyuan_video_1.5_720p_t2v.json#L374"
      ]
    ],
    "results": [
      [
        "播放成片",
        "!output/video_hunyuan_video_1.5_720p_t2v.mp4"
      ]
    ],
    "cover": "@film|Paper Flight|HUNYUANVIDEO 1.5",
    "project": "comfy-org--workflow_templates",
    "preview": "!templates/video_hunyuan_video_1.5_720p_t2v-1.webp"
  },
  {
    "id": "deer-titanic",
    "category": "科学数据",
    "title": "从 891 条乘客记录生成七张图",
    "deck": "一次开放式数据提问留下了完整对话、数值摘要与成组图表。",
    "evidence": "摘要记录了 891 名乘客和 342 名幸存者，并给出三个舱位的分子、分母。将这些数字与舱位图和性别分组图对照，可以独立检查差异。",
    "process": "用户询问数据里有哪些有趣发现。公开演示线程记录分析过程，成品目录另存七张 PNG，包括票价、年龄、家庭人数和相关性热图。",
    "model": "DeerFlow",
    "prompts": [
      [
        "用户请求与完整演示线程",
        "frontend/public/demo/threads/ad76c455-5bf9-4335-8517-fc03834ab828/thread.json"
      ]
    ],
    "results": [
      [
        "舱位与性别分组图",
        "!frontend/public/demo/threads/ad76c455-5bf9-4335-8517-fc03834ab828/user-data/outputs/visualizations/class_gender_survival.png"
      ],
      [
        "数值摘要",
        "frontend/public/demo/threads/ad76c455-5bf9-4335-8517-fc03834ab828/user-data/outputs/titanic_summary.txt"
      ],
      [
        "七张原图",
        "~frontend/public/demo/threads/ad76c455-5bf9-4335-8517-fc03834ab828/user-data/outputs/visualizations"
      ]
    ],
    "cover": "new-deer-titanic.webp",
    "project": "bytedance--deer-flow"
  },
  {
    "id": "comfy-machine-assembly",
    "category": "动态影像",
    "title": "从零件特写到一块机械铭牌",
    "deck": "用五秒完成由局部运动到清晰字样的揭示。",
    "evidence": "开场是脱焦的金属部件，中段出现方形连接件；最后银色面板上的 LTX-2.3 保持可读，周边结构整齐排开。",
    "process": "原稿要求模块在空中自行组装并描写连接件、材质和镜头距离。",
    "model": "LTX-2.3",
    "prompts": [
      [
        "节点 266 的提示词",
        "templates/video_ltx2_3_t2v.json#L231"
      ]
    ],
    "results": [
      [
        "播放成片",
        "!output/video_ltx2_3_t2v.mp4"
      ]
    ],
    "cover": "@film|Machine Assembly|LTX-2.3",
    "project": "comfy-org--workflow_templates",
    "preview": "!templates/video_ltx2_3_t2v-1.webp"
  },
  {
    "id": "waterfall",
    "project": "sora",
    "category": "动态影像",
    "title": "两秒钟的瀑布俯视镜头",
    "deck": "短镜头里，水在移动，岩壁的轮廓仍能追踪。",
    "evidence": "逐帧查看 512 × 512 的 20 帧成品，白色水柱和两侧岩壁贯穿画面。演示仓库与提示词仓库是两个独立来源。",
    "process": "指令在 v1.0 历史版本的样例表第二行。README 把样例文字和演示对应，成品采用项目 Demo 仓库固定版本。",
    "model": "Open-Sora v1.0",
    "prompts": [
      [
        "原始镜头描述",
        "assets/texts/t2v_samples.txt#L2"
      ],
      [
        "版本与成品对应",
        "README.md#L29-L37"
      ]
    ],
    "results": [
      [
        "播放两秒原片",
        "https://raw.githubusercontent.com/hpcaitech/Open-Sora-Demo/6b1804c76e68e1ffbadc97ddc5db8c9d08e13ee7/demo/v1.0/sample_2.gif"
      ]
    ],
    "cover": "@film|Waterfall|OPEN-SORA  /  20 FRAMES",
    "preview": "https://raw.githubusercontent.com/hpcaitech/Open-Sora-Demo/6b1804c76e68e1ffbadc97ddc5db8c9d08e13ee7/demo/v1.0/sample_2.gif"
  },
  {
    "id": "comfy-glass-garden",
    "category": "动态影像",
    "title": "在两张花海舞姿之间续上动作",
    "deck": "以首尾两张图为约束，生成一段缓慢舒展双臂的短片。",
    "evidence": "首幅参考把双手收在身前，末幅把双臂打开。成片中段出现过渡姿势，白衣、透亮的花朵和高调背景贯穿全段。",
    "process": "首帧和尾帧分别进入两个图像节点，文本补充手部动作和花海场景。",
    "model": "Wan 2.1 VACE",
    "prompts": [
      [
        "节点 6 的提示词",
        "templates/video_wan_vace_flf2v.json#L2320"
      ]
    ],
    "results": [
      [
        "播放成片",
        "!output/video_wan_vace_flf2v.mp4"
      ],
      [
        "动作起始图",
        "!input/video_wan_vace_flf2v_start_image.png"
      ],
      [
        "动作终点图",
        "!input/video_wan_vace_flf2v_end_image.png"
      ]
    ],
    "cover": "@film|Glass Garden|WAN 2.1 VACE",
    "project": "comfy-org--workflow_templates",
    "preview": "!templates/video_wan_vace_flf2v-1.webp"
  },
  {
    "id": "paperbanana-self",
    "category": "文字出版",
    "title": "让论文制图系统画出自己的工作流程",
    "deck": "研究团队给出了示例方法章节、图注、规划指令和对外发布的流程图。",
    "evidence": "项目页明确标识概览图由系统生成。可对照示例图注，找到左侧线性规划阶段，以及右侧由画图和评议组成的迭代环。",
    "process": "示例将方法正文与图注意图交给规划器；检索、规划、风格、可视化和评议五类角色协作。项目页未提供这幅图的完整运行日志。",
    "model": "PaperBanana",
    "prompts": [
      [
        "方法正文与完整图注",
        "demo.py#L686-L736"
      ],
      [
        "制图规划器系统提示",
        "agents/planner_agent.py#L140-L155"
      ]
    ],
    "results": [
      [
        "成品流程图",
        "!static/images/method_diagram.png"
      ],
      [
        "作者的生成说明",
        "index.html#L185-L197"
      ]
    ],
    "cover": "@paper|PaperBanana|5 AGENTS  /  METHOD FIGURE",
    "project": "dwzhu-pku--paperbanana",
    "preview": "!static/images/method_diagram.png"
  },
  {
    "id": "qwen",
    "project": "qwen",
    "category": "图像设计",
    "title": "把七个日期排上双时间轴",
    "deck": "用一段中文长提示词安排生图和编辑两条路线。",
    "evidence": "成图上排三个日期、下排四个日期。节点通过虚线与文字连接，适合逐一核对密集中文和版本顺序。",
    "process": "原稿给出标题、轴线、节点文字和位置要求。原图由上游外部资源库提供。",
    "model": "Qwen-Image-2512",
    "prompts": [
      [
        "中文原稿与成品对应",
        "README.md#L450-L454"
      ]
    ],
    "results": [
      [
        "原尺寸时间轴",
        "https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/image2512/%E5%B9%BB%E7%81%AF%E7%89%879.JPG"
      ]
    ],
    "cover": "@paper|生图  ·  编辑|QWEN  /  7 MILESTONES",
    "preview": "https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/image2512/%E5%B9%BB%E7%81%AF%E7%89%879.JPG"
  },
  {
    "id": "mistral-paper-annotations",
    "category": "文字出版",
    "title": "给论文正文和插图分别做结构化批注",
    "deck": "在同一份 PDF 上提取作者与摘要，并为检测到的图片记录分类、说明和坐标。",
    "evidence": "保存的输出包含原论文标题、作者列表和逐图边界框，最后一节还把识别出的图像嵌回正文。读者可以同时核对字段内容和它对应的页面区域。",
    "process": "字段说明写进 Pydantic 模型，分别规定文档与图片输出格式；Notebook 对给定页面运行带批注的 OCR，再将图文渲染在一起。",
    "model": "Mistral OCR",
    "prompts": [
      [
        "文档与插图字段指令",
        "mistral/ocr/data_extraction.ipynb?plain=1#L1427-L1450"
      ]
    ],
    "results": [
      [
        "查看已执行的批注笔记本",
        "https://nbviewer.org/github/mistralai/cookbook/blob/76f0c6790b70d7886b23bce9531d595b87ddd84e/mistral/ocr/data_extraction.ipynb"
      ],
      [
        "对照论文 PDF",
        "mistral/ocr/mistral7b.pdf"
      ]
    ],
    "cover": "@paper|Paper to JSON|DOCUMENT ANNOTATION  /  OCR",
    "project": "mistralai--cookbook"
  },
  {
    "id": "editday",
    "project": "nano",
    "category": "图像设计",
    "title": "把街拍从夜晚改到午后",
    "deck": "一次编辑只换光线，保留人物、手势和店面。",
    "evidence": "对照夜景与日景中手上的香蕉、视线和店面边缘。日景成片来自四个候选中的第三张。",
    "process": "先生成夜间闪光灯底图，再引用该图，明确规定要保留的街道和人物细节。",
    "model": "Nano Banana 2.1",
    "prompts": [
      [
        "夜景指令",
        "assets/prompts/gallery-edit-night-flash.txt"
      ],
      [
        "改光指令",
        "assets/prompts/gallery-edit-sunny-day.txt"
      ]
    ],
    "results": [
      [
        "夜景底图",
        "!assets/gallery/edit-before-night-flash.jpg"
      ],
      [
        "日景成片",
        "!assets/gallery/edit-after-sunny-day.jpg"
      ]
    ],
    "cover": "edit-after-sunny-day.jpg"
  },
  {
    "id": "gemini-cupcake-boxes",
    "category": "科学数据",
    "title": "给纸杯蛋糕逐个标出配料和位置",
    "deck": "同一份笔记本保留了输入照片、逐物体 JSON 和画好检测框的结果。",
    "evidence": "输出有 13 条边框记录，标签区分粉色裱花、彩色糖粒和眼睛装饰等细节。原图上画出的框可逐个核查，也能发现边界偏差。",
    "process": "系统指令约束返回标签与边框；用户要求按顶部装饰描述每个蛋糕，再由绘图函数将归一化坐标投影回图像。",
    "model": "Gemini · spatial understanding",
    "prompts": [
      [
        "边框格式约束",
        "quickstarts/Spatial_understanding.ipynb?plain=1#L224-L234"
      ],
      [
        "蛋糕识别请求",
        "quickstarts/Spatial_understanding.ipynb?plain=1#L538-L559"
      ]
    ],
    "results": [
      [
        "输入、坐标与可视化结果",
        "https://nbviewer.org/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/quickstarts/Spatial_understanding.ipynb"
      ]
    ],
    "cover": "@math|13 boxes|CUPCAKES  /  GROUNDING",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "claude-chart-crossreading",
    "category": "科学数据",
    "title": "从一页年报的四张图里交叉读数",
    "deck": "同一页 PDF 同时提供销量、营收、市场数和售车机数，三次追问由浅入深。",
    "evidence": "已保存的答复从图中读出 2020 年营收 55.87 亿美元，再以 311 减 4 得到新增 307 个市场。最后一问跨图组合 2016 年营收和销量，读者可以自行复算。",
    "process": "作者把年报页面作为文档输入，先要求用一句话辨认内容，再逐条提出读值、差值和单位收入问题。原图及其第三方素材仅在上游查看。",
    "model": "Claude · document vision",
    "prompts": [
      [
        "三个明确问题",
        "multimodal/reading_charts_graphs_powerpoints.ipynb?plain=1#L187-L192"
      ]
    ],
    "results": [
      [
        "保存的回答和计算过程",
        "https://nbviewer.org/github/anthropics/claude-cookbooks/blob/8ad5de647d4f0f50c95d74aabc8aa20a3f70cdd3/multimodal/reading_charts_graphs_powerpoints.ipynb"
      ],
      [
        "原始图表页面",
        "images/reading_charts_graphs/cvna_2021_annual_report_image.png"
      ]
    ],
    "cover": "@math|4 → 311|ANNUAL REPORT  /  CHART QA",
    "project": "anthropics--claude-cookbooks"
  },
  {
    "id": "hf-malm-retrieval",
    "category": "科学数据",
    "title": "从家具说明书的图示里找出装配人数",
    "deck": "检索结果把候选页排好序，保留页图，再交给视觉模型阅读。",
    "evidence": "查询 MALM 需要几人安装后，笔记本保存了前三页候选及其分数、三幅页图和回答“两人”。可以先看证据页，再判断回答是否得到图示支持。",
    "process": "先将说明书 PDF 页面作为图像索引，用 ColPali 检索，然后把问题和选中的页图送入 Qwen2-VL。此处链接作者笔记本，图示仍由原说明书提供。",
    "model": "ColPali + Qwen2-VL-7B-Instruct",
    "prompts": [
      [
        "用户问题与检索代码",
        "notebooks/en/multimodal_rag_using_document_retrieval_and_vlms.ipynb?plain=1#L500-L506"
      ],
      [
        "完整多模态工作流",
        "notebooks/en/multimodal_rag_using_document_retrieval_and_vlms.ipynb"
      ]
    ],
    "results": [
      [
        "阅读候选页和保存的答案",
        "https://nbviewer.org/github/huggingface/cookbook/blob/b23df069425fe24cd9a38f8a86c5cb9e163917a0/notebooks/en/multimodal_rag_using_document_retrieval_and_vlms.ipynb"
      ]
    ],
    "cover": "@paper|MALM|VISUAL RETRIEVAL  /  MANUALS",
    "project": "huggingface--cookbook"
  },
  {
    "id": "sora-fridge-edit",
    "category": "动态影像",
    "title": "冰箱门后，怪物换了颜色",
    "deck": "用一张首帧生成出场镜头，再只要求改变怪物的颜色。",
    "evidence": "原片与改色版都能播放。逐帧比较，沙地、地平线和冰箱仍可辨认；怪物变成橙色，出场位置与原片也有偏移。",
    "process": "第一轮用冰箱静帧与动作指令生成视频。第二轮编辑引用原片；教程把原片和改色视频并排发表。",
    "model": "Sora 2",
    "prompts": [
      [
        "首帧与动作提示",
        "examples/sora/sora2_prompting_guide.ipynb?plain=1#L320"
      ],
      [
        "原片与改色指令",
        "examples/sora/sora2_prompting_guide.ipynb?plain=1#L369"
      ]
    ],
    "results": [
      [
        "紫色怪物原片",
        "https://cdn.openai.com/API/docs/images/sora/sora_monster_original.gif"
      ],
      [
        "橙色怪物改片",
        "https://cdn.openai.com/API/docs/images/sora/sora_monster_orange.gif"
      ]
    ],
    "cover": "@film|Fridge Creature|SHOT / REMIX",
    "project": "cookbook",
    "preview": "https://cdn.openai.com/API/docs/images/sora/sora_monster_orange.gif"
  },
  {
    "id": "sofa-three-refs",
    "category": "图像设计",
    "title": "三张参考图换掉客厅的沙发",
    "deck": "一张定场景，一张选沙发，一张指定坐在沙发上的人物。",
    "evidence": "作者发布的 2048 × 2048 PNG 同时含有 prompt 和 workflow 元数据。成图里可见浅色绒面沙发与黑衣人物，嵌入的文本和模板中的编辑指令一致。",
    "process": "模板分别读入客厅、目标沙发和人物图片，送入 FLUX.2 编辑节点。原 PNG 保存实际运行时的参数，发布模板中的默认设置可以不同。",
    "model": "FLUX.2 [max]",
    "prompts": [
      [
        "三图工作流与提示词",
        "templates/api_bfl_flux2_max_sofa_swap.json"
      ]
    ],
    "results": [
      [
        "查看原 PNG 与嵌入工作流",
        "!output/api_bfl_flux2_max_sofa_swap.png"
      ],
      [
        "原始客厅",
        "!input/minimalist_wooden_sofa_living_room.png"
      ],
      [
        "目标沙发",
        "!input/fluffy_beige_sofa.png"
      ]
    ],
    "cover": "@paper|Three References|ROOM / SOFA / PERSON",
    "project": "comfy-org--workflow_templates",
    "preview": "!output/api_bfl_flux2_max_sofa_swap.png",
    "thumbnail": "!templates/api_bfl_flux2_max_sofa_swap-1.webp"
  },
  {
    "id": "japanese-bento-labels",
    "category": "科学数据",
    "title": "给九格便当做一份日英标签图",
    "deck": "在同一张图片里定位食物、给出日文名称并附英文译名。",
    "evidence": "保存的结果有九组二维框与标签，旁边有实际 PNG 叠图。饭团、鲷鱼烧和樱饼的位置与标签都可对照检查。",
    "process": "模型输出四个归一化坐标和日英标签。Notebook 再用绘图函数将边框和文字画回原图。",
    "model": "Gemini · spatial understanding",
    "prompts": [
      [
        "双语定位原稿",
        "quickstarts/Spatial_understanding.ipynb?plain=1#L746"
      ]
    ],
    "results": [
      [
        "九个定位框与成图",
        "https://colab.research.google.com/github/google-gemini/cookbook/blob/e3162f215d01a6fffed68bc4cf499e533c18da7d/quickstarts/Spatial_understanding.ipynb#scrollTo=NLmbPUTg3wxx"
      ],
      [
        "完整执行记录",
        "quickstarts/Spatial_understanding.ipynb"
      ]
    ],
    "cover": "@paper|お弁当|9 LABELS",
    "project": "google-gemini--cookbook"
  },
  {
    "id": "felt-robot-mountain",
    "category": "图像设计",
    "title": "让毛毡机器人翻山，再去吊床上睡觉",
    "deck": "从旧档案图提取角色设定，再把同一蓝色机器人送入多个山地场景。",
    "evidence": "作者用动图展开输入与派生图片的关系网。可沿同一角色依次找到爬坡、桥面与吊床的变体，并比较轮廓、毛毡材质及山峰的位置。",
    "process": "新场景同时引用角色设定图和前一幅场景。最后一轮要求用吊床替换桥面，同时让机器人闭眼；源 notebook 还展示如何保存父图 ID 与提示词。",
    "model": "Gemini · Nano Banana",
    "prompts": [
      [
        "角色设定与场景依赖",
        "gemini/use-cases/media-generation/consistent_imagery_generation.ipynb"
      ],
      [
        "吊床场景原稿",
        "gemini/use-cases/media-generation/consistent_imagery_generation.ipynb?plain=1#L1196"
      ]
    ],
    "results": [
      [
        "作者的成品关系图",
        "https://storage.googleapis.com/github-repo/generative-ai/gemini/use-cases/media-generation/consistent_imagery_generation/cover_graph_animated.gif"
      ]
    ],
    "cover": "@paper|Felt Expedition|REFERENCE GRAPH",
    "project": "googlecloudplatform--generative-ai",
    "preview": "https://storage.googleapis.com/github-repo/generative-ai/gemini/use-cases/media-generation/consistent_imagery_generation/cover_graph_animated.gif"
  },
  {
    "id": "diving-helmet",
    "category": "三维空间",
    "title": "一顶有铜绿的老式潜水盔",
    "deck": "从一段物件描述，到可以转动查看舷窗、护栅与底座的三维模型。",
    "evidence": "正面舷窗、两侧护栅和颈部法兰从不同角度都能辨认。成品 GLB 含纹理和 497,814 个三角面，可以绕到背面检查轮廓。",
    "process": "工作流提供完整英文描述，指定旧黄铜、玻璃舷窗和木箱。模型节点的目标为 50 万个三角面，保存节点的文件名与发布的 GLB 对应。",
    "model": "Hunyuan3D 3.6",
    "prompts": [
      [
        "打开生成与保存节点",
        "templates/api_hunyuan3d_3_6_text_to_model.json"
      ]
    ],
    "results": [
      [
        "打开三维成品（GLB）",
        "output/api_hunyuan3d_3_6_text_to_model.glb"
      ]
    ],
    "cover": "@math|Brass & Glass|3D / GLB",
    "project": "comfy-org--workflow_templates",
    "preview": "!templates/api_hunyuan3d_3_6_text_to_model-1.webp"
  }
];


const promptSamples = {
  "valley": [
    "编辑原图的完整指令",
    "Turn this drawing into a photorealistic image.\nPreserve the exact layout, proportions, and perspective.\nChoose realistic materials and lighting consistent with the sketch intent.\nDo not add new elements or text."
  ],
  "coffee": [
    "第二步 · 翻译标签",
    "Translate the text in the infographic to Spanish. Do not change any other aspect of the image."
  ],
  "mascot": [
    "冲浪分支 · 与角色底图配合使用",
    "Recreate this exact banana character: keep its face, big glossy eyes, smile, proportions and smooth shiny yellow material identical. No text, no letters, no numbers. Now show it standing on a small surfboard riding a gentle turquoise wave, both arms out for balance, big happy smile, bright sunny sky, splashing water droplets."
  ],
  "editday": [
    "日景编辑 · 与夜景底图配合使用",
    "Edit this exact photo. Change only the time of day and the lighting: it is now a bright sunny afternoon with a clear blue sky and direct warm sunlight, with natural soft sun shadows, no flash, the sky visible between the buildings and the street in full daylight. Everything else must stay exactly the same: the woman's face, expression, head angle and the direction of her gaze toward the left side of the frame, her hair, her exact pose and both hands, the banana and how she holds it, her jacket, jeans and bag, the camera angle and framing, the shop window with its reflections and sign, and the pavement. Do not move, add, remove or restyle anything."
  ],
  "qwen": [
    "时间轴 · 中文原稿",
    "这是一张现代风格的科技感幻灯片，整体采用深蓝色渐变背景。标题是“Qwen-Image发展历程”。下方一条水平延伸的发光时间轴，轴线中间写着“生图路线”。由左侧淡蓝色渐变为右侧深紫色，并以精致的箭头收尾。时间轴上每个节点通过虚线连接至下方醒目的蓝色圆角矩形日期标签，标签内为清晰白色字体，从左向右依次写着：“2025年5月6日 Qwen-Image 项目启动”“2025年8月4日  Qwen-Image 开源发布”“2025年12月31日 Qwen-Image-2512 开源发布” （周围光晕显著）在下方一条水平延伸的发光时间轴，轴线中间写着“编辑路线”。由左侧淡蓝色渐变为右侧深紫色，并以精致的箭头收尾。时间轴上每个节点通过虚线连接至下方醒目的蓝色圆角矩形日期标签，标签内为清晰白色字体，从左向右依次写着：“2025年8月18日 Qwen-Image-Edit 开源发布”“2025年9月22日 Qwen-Image-Edit-2509 开源发布”“2025年12月19日 Qwen-Image-Layered 开源发布”“2025年12月23日 Qwen-Image-Edit-2511 开源发布”"
  ],
  "waterfall": [
    "镜头描述",
    "The video captures the majestic beauty of a waterfall cascading down a cliff into a serene lake. The waterfall, with its powerful flow, is the central focus of the video. The surrounding landscape is lush and green, with trees and foliage adding to the natural beauty of the scene. The camera angle provides a bird's eye view of the waterfall, allowing viewers to appreciate the full height and grandeur of the waterfall. The video is a stunning representation of nature's power and beauty."
  ],
  "diving-helmet": [
    "生成潜水盔的完整英文提示词",
    "A vintage brass diving helmet standing on a small wooden crate, heavily riveted dome with a circular front porthole and thick glass, two side grilles, a bolted neck ring, weathered brass with green patina and worn edges, museum object, clean readable silhouette, studio lighting."
  ],
  "cad-01-twisted-hex-vase": [
    "完整英文设计要求",
    "Design a twisted hexagonal vase: a hollow shell about 150 mm tall that tapers from a 70 mm base to a 50 mm mouth, with the hexagonal cross-section twisting 120 degrees from bottom to top, a 2 mm wall, and a closed bottom."
  ],
  "cad-02-knurled-control-knob": [
    "完整英文设计要求",
    "Make a knurled control knob 40 mm in diameter and 22 mm tall with a diamond-knurled grip, a raised pointer mark on top, a 6 mm D-shaped shaft bore, and an M3 set-screw hole through the side."
  ],
  "cad-04-honeycomb-bracket": [
    "完整英文设计要求",
    "Design a 90-degree angle mounting bracket with 80x80 mm flanges that are 5 mm thick, lightened with a hexagonal honeycomb cutout pattern on both faces, four M5 mounting holes, and a filleted inside corner."
  ],
  "cad-09-herringbone-planetary-gearbox": [
    "完整英文设计要求",
    "Model a herringbone planetary gear stage at module 1.5: a central sun gear with 18 teeth, three planet gears with 18 teeth each meshing around it, an internal ring gear with 54 teeth, and a carrier plate linking the three planet axles. Color the sun, planets, ring, and carrier differently."
  ],
  "comfy-blue-hour": [
    "工作流节点中的原始提示词",
    "Modern architectural photography at night, blue hour. Anti-glare technology, crisp and clear lens, no lens flare. The light is contained and well-defined, warm glowing windows without light bleeding. Sharp architectural edges, clean optics, cinematic lighting with controlled highlights, professional high-contrast finish, 85mm, f/8 for maximum clarity."
  ],
  "comfy-label-to-shelf": [
    "工作流节点中的原始提示词",
    "Photorealistic commercial product photography, a complete wine brand collection display derived from the reference image. Central hero is the original wine bottle with its purple label and two-women flat grain illustration. Surrounding products include a rigid wine gift box, canvas tote bag, wine glass, corkscrew, wooden cork, small grape cluster, branded paper card and fabric pouch. All items are printed or decorated with the same brand visual identity from reference: two women characters, geometric flowers, lavender purple, royal blue, pink, orange, grainy flat graphic style. Arranged on a light wooden table with soft studio lighting, elegant lifestyle mockup, shallow depth of field, realistic glass, paper and fabric texture, premium wine brand styling, clean background, high detail.\n"
  ],
  "comfy-eternal-muse": [
    "工作流节点中的原始提示词",
    "A square 1:1 magazine poster cover in a refined classical art collage style. Background is warm ivory textured paper with subtle grain, speckles, and a vintage print feel. At the center stands a blindfolded classical Greek marble statue bust of a serene woman with softly waved hair and flowing draped fabric over her shoulders, rendered in a black-and-white halftone dot print effect with fine engraved-line detailing and high contrast. Behind her, two fainter mirrored marble goddess heads peek out from layered torn paper pieces in deep midnight navy and muted antique gold, with rough ripped edges and delicate dripping paint streaks that melt downward. The large, elegant high-contrast serif headline \"Ideogram 4.5\" dominates the top of the layout. \"Ideogram\" is set in charcoal black and \"4.5\" in metallic antique gold, with the statue's head slightly overlapping the letters to create depth. Above the headline, small centered serif text reads \"HER VOICE WAS CARVED IN STONE / ONLY THE LIGHT REMEMBERS WHAT SHE SPOKE\". A vertical gold caption on the left reads \"A VISUAL ARTWORK\", and a vertical caption on the right reads \"DESIGNED BY IDEOGRAM 4.5\". At the lower left, a navy block holds large cream serif text reading \"ETERNAL MUSE\". Small four-pointed gold star sparkles sit in the corners. The composition is balanced and symmetrical, like a museum exhibition poster, and evokes an editorial luxury magazine cover. The palette is ivory, charcoal, navy, and gold only, with no red tones. The mood is timeless, poetic, and artistic, with soft studio lighting, crisp typography, and high detail."
  ],
  "comfy-graphite-grip": [
    "工作流节点中的原始提示词",
    "Edit @Image1: change ONLY the two side grip panels of the controller. Replace their carbon-fibre weave\nwith anodised aluminium: a fine bead-blasted, satin metallic surface in deep graphite grey, uniform and\nmatte, with a very subtle micro-texture, softly diffused anisotropic highlight running along the length\nof each grip, and crisp machined bevels where the panels meet the body. The metal must read as one solid\nmachined part, not a wrap or a sticker: no carbon weave, no fabric, no brushed lines crossing the shape.\nKeep the lighting exactly as shot: the existing cool rim light from the upper right produces one soft\nelongated highlight ridge per grip, nothing new is lit. The glossy black centre body, the joysticks,\nbuttons, D-pad, centre touchpad, seams, screws, every reflection and the entire background stay\npixel-identical and untouched. No text, no logo, no scratches, no fingerprints."
  ],
  "comfy-cloud-hat": [
    "工作流节点中的原始提示词",
    "A man in a beige suit, white shirt, and yellow tie stands against a clear blue sky, with a large, fluffy white cloud replacing his head, and a brown hat visible within the cloud.\n"
  ],
  "comfy-desert-hovercar": [
    "工作流节点中的原始提示词",
    "Replace the green muscle car with a polished retro-futuristic orange hover car, wide curved body, subtle glowing undercarriage lights, parked in front of the same gas station. Keep the original composition, desert background, building structure, dust, lighting and perspective unchanged. The new car must fit the scene naturally and cast a realistic shadow."
  ],
  "comfy-sky-whale": [
    "工作流节点中的原始提示词",
    "Use the whale figure from @image1 and make it roam across the sky above the picture in @image2"
  ],
  "comfy-lunar-flow": [
    "工作流节点中的原始提示词",
    "Analyze the visual style, layout, color palette, and infographic format of the reference image. Create a product technical analysis infographic for shoe that perfectly matches the reference's design language, including layout structure, UI elements, feature callouts, and information presentation style."
  ],
  "comfy-mortar-study": [
    "工作流节点中的原始提示词",
    "seamless tiling grey-brown brick wall, keep the running bond and pale lime mortar joints of the source photo, weathered stone faces with fine grain, flat even lighting, no perspective"
  ],
  "comfy-cosmos-at-dusk": [
    "工作流节点中的原始提示词",
    "A cluster of wild cosmos flowers swaying in gentle wind, crinkled soft petals and slender green stems, warm golden hour sunlight, natural field scenery, detailed floral texture, lifelike outdoor atmosphere"
  ],
  "comfy-two-colour-light": [
    "工作流节点中的原始提示词",
    "High-fashion portrait of a man with a shaved head and stubble, head tilted back and gazing upward. His skin and thick-knitted dark green turtleneck sweater are bathed in a monochromatic teal-green light, creating a uniform, matte finish. He wears round, thin-framed sunglasses with reflective amber-orange lenses that catch the light. The background is a solid, vibrant burnt orange, creating a bold, high-contrast color palette. The lighting is hard and directional, casting sharp shadows on his face. Hyper-detailed, photorealistic, sharp focus on facial features and fabric texture, editorial photography, 8K."
  ],
  "comfy-timeless-vintage": [
    "工作流节点中的原始提示词",
    "A retro 1950s mid-century e-commerce homepage design, full-page web layout, square canvas, vintage printed-paper aesthetic: aged cream background with fine halftone grain, slightly yellowed edges, thin dark-green hairline rules separating the sections, muted palette of deep pine green, teal, coral red-orange, warm red and off-white.\n\nTop: a full-width muted teal announcement bar with centered small uppercase serif text \"★ FREE SHIPPING ON ORDERS OVER $75 ★\", with a tiny star at each end. Below it the header, laid out on one row: on the left a horizontal menu in small dark-green uppercase condensed type reading \"NEW ARRIVALS  WOMEN  MEN  ACCESSORIES  SALE  ABOUT\"; centered, the brand block with the tiny line \"EST. ★ 2010\" above a large warm-red hand-painted script wordmark \"Timeless\" with a thin off-white outline, then \"VINTAGE\" in bold dark-green serif capitals beneath it and a small \"CLOTHING CO.\" line with flanking rules; on the right three small dark-green line icons with tiny uppercase labels \"SEARCH\", \"ACCOUNT\", \"CART\", the cart icon in coral red. A horizontal hairline rule runs under the header.\n\nHero: a large rounded rectangle panel in pale mint with a thin dark-green border, containing on the left the small uppercase line \"★ AUTHENTIC STYLES. TIMELESS YOU.\", then the word \"Vintage\" in enormous warm-red hand-painted script with a soft off-white outline and a subtle extruded shadow, then \"NEVER FADES\" in heavy dark-green serif capitals, then two lines of centered grey-green body copy \"Handpicked vintage clothing from every era. Unique pieces with a story to tell.\", then a coral ribbon-shaped button with a notched tail and small star at each end containing the uppercase text \"SHOP NEW ARRIVALS →\". On the right side of the panel: a 1950s woman in a pale yellow cardigan, plaid full skirt, sunglasses and a polka-dot headscarf standing beside a pink 1950s sedan, plus a leaning vintage roadside sign painted in red and dark green with the text \"Timeless\" in script and \"VINTAGE CLOTHING CO.\" in capitals, and a small teal starburst badge to the right reading \"SUSTAINABLE FASHION TIMELESS STYLE\" in tiny stacked uppercase type.\n\nMiddle: a centered section heading \"★ SHOP BY CATEGORY ★\" in bold dark-green uppercase with small coral stars. Beneath it a single row of five circular product medallions, each a vintage photograph inside a cream ring with a thin dark-green outline: a smiling woman in a pink dress, a man in a brown suit, a brown leather handbag, a pair of dark loafers, and a blue denim jacket. Under each medallion sits a coral ribbon banner with a notched tail holding the uppercase label \"★ DRESSES ★\", \"★ MEN ★\", \"★ ACCESSORIES ★\", \"★ SHOES ★\", \"★ OUTERWEAR ★\", each with a small green star below the ribbon.\n\nLower band: a wide pale mint panel with a thin border. Inside on the left, a woman in a green blouse playing a vinyl record on a cream and brown suitcase-style record player. On the right, a warm photograph of a small vintage storefront with a striped awning and signs reading \"Timeless\" and \"VINTAGE FINDS\". Centered between them: \"More Than Clothes,\" in dark-green hand-written script, then \"★ IT'S A LIFESTYLE ★\" in bold dark-green uppercase, then three lines of grey-green body copy \"We believe in quality, individuality, and the charm of the past. Every piece is curated with care and meant to be loved for years to come.\", then a coral ribbon button reading \"READ OUR STORY →\".\n\nFooter: a darker teal band across the bottom with a small envelope icon and the heading \"JOIN OUR MAILING LIST\" beside the line \"Get updates on new arrivals and special offers!\", three small circular social icons in the middle (facebook, instagram, pinterest) under a thin vertical hairline, a heading \"CUSTOMER CARE\" with the items \"Shipping\", \"Returns\", \"FAQ\", \"Contact Us\", and on the right \"© 2024 TIMELESS VINTAGE\" with \"All rights reserved.\" beneath it.\n\nStyle notes: authentic mid-century print advertising look, 1950s American graphic design, hand-painted script paired with condensed serif capitals, halftone photo collages cut out on flat color fields, restrained ornament from stars and thin rules, crisp legible small text, no gradients, no neon, no modern flat-UI look, no watermark, no checkerboard."
  ],
  "comfy-the-ice-cream-van": [
    "工作流节点中的原始提示词",
    "Replace the vintage yellow taxi in <Picture 1> with a pastel pink ice-cream truck with a scalloped awning and a glowing service window, sitting in the same side profile at the curb."
  ],
  "comfy-plush-meadow": [
    "工作流节点中的原始提示词",
    "The image is a cheerful toy-packaging poster built around a handmade plush fox floating above a summer meadow, drawn in a warm, fairly saturated palette: clear sky blue deepening toward the top, rich burnt-sienna and terracotta plush for the fox, warm cream, fresh sage green in the meadow, cornflower and cherry-red accents on the small props, and buttercup yellow in the lettering, with bright afternoon sun from the upper left and crisp short shadows. The fox is the hero, sewn from long-staple mohair-type plush in warm burnt sienna and hand-stuffed so its silhouette is slightly lumpy; the pile is long and irregular, single fibres catching the light along its outline as a bright hairy halo against the sky, matted in patches where it has been handled, with cream muzzle, chest bib and sock paws, small pointed ears with soft cream inner felt, matte dark eyes with a dull highlight, a stitched smile, brushed felt blush patches, a small black felt nose, and a brush tail whose long pile fades to cream at the tip. It floats tilted in the air, hind legs tucked, one foreleg raised holding a small bunch of felt daisies in off-white and dusty rose, a thin felt collar with a small dull brass bell around its neck. Around and behind it the scene is populated rather than empty: a small plush mushroom friend sits on the grass at the lower right, its rounded cap in cherry red felt with cream spots and a stitched face on a cream stalk; a tiny round plush bird in cornflower blue perches on the fox's tail, its body made of short dense pile with a small felt beak; a second, much smaller fox plush lies on its back on the grass at the lower left, legs in the air; three felt daisies on thin wire stems stand in the meadow, and a scatter of loose felt petals and two small acorns lie among the lit blades; a few soft felt cloud puffs hang on thin white strings from the upper right, and a folded paper plane with a dashed trail glides across the sky toward the fox. Thin white line doodles are drawn flat over the blue: four small four-point stars, one larger outlined star at the left, a loose squiggle beside the raised paw, and a dotted vertical line at the right, all in a loose dry hand-drawn stroke. The typography is set in soft matte material rather than glossy plastic: across the top of the frame the word \"MINIMAX\" is inflatable and rounded but reads as thick felted wool, in warm buttercup-cream with a faint fibre texture, edges slightly soft and imperfect, lit gently from above with a shaded underside and no specular shine, filling the full width and slightly arched; directly beneath, smaller and centred, \"H3\" sits between two small dots, and below it a second small bouncy line reads \"IMAGE MODEL\" in the same felted cream. Along the bottom, on the white cloud band, a heavy bold sans-serif logotype reads \"TEXT TO IMAGE\" in saturated cornflower blue, tracked wide across almost the full width, its ink slightly uneven as if printed on soft paper. Just above the right end of that line a small right-aligned block of the same cornflower is stacked in four short lines reading \"ONE CHECKPOINT\", \"TWO TASKS\", \"SIX STEPS\", \"NO CFG\". All lettering is English only, with no Chinese characters anywhere on the poster, and the light is bright and even with soft shadows under every plush object."
  ],
  "comfy-through-the-wheel": [
    "工作流节点中的原始提示词",
    "Aspect ratio: 4:3\nRequest: view through the spokes and rim of an out-of-focus bicycle wheel in extreme foreground, overlaying a sunlit courtyard, whitewashed wall and wooden gate in the midground, two children running past a line of drying sheets, terracotta pots and a lemon tree at the edge, blown-out hazy backlight with oversized golden bokeh orbs, rainbow light leaks across the upper corner, cinematic framing, natural daylight, vintage film aesthetic Absolutely no text, no typography, no letters, no words, no numbers, no logos, no watermark, no captions, pure imagery only."
  ],
  "comfy-sandstone-passage": [
    "工作流节点中的原始提示词",
    "A surreal architectural scene featuring a woman in a flowing white dress walking away from the viewer through a narrow canyon of smooth, organic beige rock formations. The architecture resembles fluid sandstone or sculpted clay with undulating curves and soft edges. Bright sunlight streams from above, casting sharp shadows on the ground and illuminating the textured surfaces of the walls. The sky is a clear, deep blue visible at the top of the frame. The composition uses leading lines formed by the canyon walls to draw the eye toward the figure in the distance. High-quality photorealistic rendering with 8k resolution, cinematic lighting, dramatic contrast between light and shadow, and a sense of scale emphasizing the grandeur of the environment."
  ],
  "comfy-moonlit-oculus": [
    "工作流节点中的原始提示词",
    "Relight the scene as a clear moonlit night: the sky seen through the oculus becomes a deep night sky with a bright full moon and a few stars, and the tree stays as a dark night silhouette. Soft blue-silver moonlight is now the only light source, casting a cool pale pool of light on the circular stone platform and a long soft shadow of the dancer. The concrete walls turn cool blue-grey with deep shadows, and the dancer's black dress catches a faint silver rim light. Keep her exact pose, the architecture, the framing and the tree position unchanged."
  ],
  "comfy-still-in-the-crowd": [
    "工作流节点中的原始提示词",
    "Landscape-format slow-shutter street portrait in a city. A woman with light brown hair tied back stands in the middle of a crowd, in a white suit turned slightly to the side, her face turned back to the camera with a calm, alert expression. She sits slightly right of center, framed to around the hips: her small gold earrings, her eyes and the lapels of the suit stay sharp, while everything below the chest is partly hidden by pedestrians passing across her.\n\nThe people around her are dark-clothed figures smeared horizontally in motion blur — a light coat in the lower left drags a patch of warm gray haze, a dark body close on the right blocks the background — and the figures keep clear front-to-back separation from each other. Warm light falls from high above onto the crown of her hair and the side of her cheek, and the white suit reads as the most complete bright mass against dark brown, ink black and a little olive gray.\n\nFocus is locked on the still figure; the motion streaking belongs only to the crowd moving in front of and behind her."
  ],
  "comfy-floral-silhouette": [
    "工作流节点中的原始提示词",
    "Surreal double exposure portrait, semi-transparent glass human silhouette filled with fresh flowers and green foliage, faceless, glossy royal blue nylon baseball cap & shiny royal blue puffer jacket, bird of paradise, white jasmine, light purple forget-me-nots, lush leaves through glass gaps, subtle glass light refraction, plain off-white minimalist background, soft studio lighting, high fashion editorial, hyperrealistic texture, reflective synthetic fabric, delicate translucent flower layers, vertical composition, sharp focus, 8K ultra detailed, neutral tones with bright blue & orange floral pops, botanical glass fashion art"
  ],
  "comfy-across-the-meadow": [
    "工作流节点中的原始提示词",
    "Change the ocean background in the video to a grassland and make the horse run on the grassland."
  ],
  "comfy-paper-flight": [
    "工作流节点中的原始提示词",
    "A paper airplane released from the top of a skyscraper, gliding through urban canyons, crossing traffic, flying over streets, spiraling upward between buildings. The camera follows the paper airplane's perspective, shooting cityscape in first-person POV, finally flying toward the sunset, disappearing in golden light. Creative camera movement, free perspective, dreamlike colors."
  ],
  "comfy-machine-assembly": [
    "工作流节点中的原始提示词",
    "Dynamic cinematic close-up of high-tech modular machinery self-assembling in midair, precision robotic parts, magnetic connectors, and glowing circuits clicking together, subtle smoke and light flares, extremely detailed titanium textures. The final product displays a clean, clear surface with large glowing engraved text “LTX-2.3” centered and unobstructed, dramatic lighting, photorealism, 8K, sharp focus.\n"
  ],
  "comfy-glass-garden": [
    "工作流节点中的原始提示词",
    "A girl is dancing in a sea of flowers, slowly moving her hands, stretching her arms. There is a super close - up and a close - up of the upper body. The character is surrounded by other transparent glass flowers in the style of Nicoletta Ceccoli, creating a beautiful, surreal, and emotionally expressive movie scene. It has a white and transparent feeling, is dreamy, and in close range. "
  ],
  "split-cook-props": [
    "作者公开的原稿",
    "Top-down roguelike dungeon pack: treasure chest, barrel, torch, crate, urn, door, sword, shield, slime, skeleton, gold, and loot. One cohesive set in a single style."
  ],
  "split-cook-buildings": [
    "作者公开的原稿",
    "Rpg buildings"
  ],
  "split-cook-icons": [
    "作者公开的原稿",
    "Magical spells"
  ],
  "split-cook-logo": [
    "作者公开的原稿",
    "game name: \"Loot Goblins\"\n\nDescription:\nGame about a dungeon crawler goblins 'rat race'"
  ],
  "split-nova-blitz": [
    "游戏状态文件里的原始提示词",
    "Neon arcade space shooter — blast waves of alien fighters in a glowing cyberpunk cosmos"
  ]
};
