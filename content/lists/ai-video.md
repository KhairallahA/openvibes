---
title: Every free way to make AI video ($0, all in one)
shortTitle: Free AI video
hook: F*CK PAYING FOR AI VIDEO
description: '209 free AI video tools and open models, checked on official pages: daily cloud credits, local runners, open video and keyframe models, ComfyUI nodes, avatars, upscalers, voice and music. What ''free'' actually includes, with no guessed limits.'
lede: Cloud credits you can spend today, open video and keyframe models you can run on your own GPU, ComfyUI nodes, lip-sync tools, free editors, and the speech and music models that finish the job. 209 hand-checked items. Every limit below was read on the official page on 2 Dec 2026. If we could not confirm a number, we left it out.
category: Creative tools
tags:
- ai video
- free
- open-source
- text-to-video
- comfyui
- wan
icon: ▶
accent: '#ff6a3d'
updated: '2026-12-02'
verified: '2026-12-02'
featured: true
stats:
- value: '209'
  label: hand-checked tools
  note: cloud, local models, nodes, editors
- value: '11'
  label: sections
  note: generate, run locally, lip-sync, edit, sound
- value: 100/day
  label: Krea units, no card
  note: Flow is 50 credits a day
roadmap:
- title: Install a local runner
  phase: Day 1
  category: Start here
  summary: Put Comfy Desktop, WanGP, FramePack or Draw Things on your machine, or try the official Wan, LTX and LivePortrait Spaces in the browser first.
  topics:
  - ComfyUI
  - WanGP
  - Spaces
- title: Make a clip in the browser
  phase: Day 1
  category: Free in the browser
  summary: Start with Google Flow's 50 daily credits, Krea's 100 daily units, or Hailuo's three-day welcome. Read each plan's watermark and commercial rules before you publish.
  topics:
  - credits
  - watermarks
- title: Run an open video model
  phase: Week 1
  category: Open video models
  summary: On a 24 GB GPU, Wan 2.2 TI2V 5B or LTX-2.5 is a realistic start. Add VACE, Fun, SkyReels V2 or Hunyuan I2V when you need control, editing or image-to-video.
  topics:
  - Apache 2.0
  - VRAM
- title: Generate better start frames
  phase: Week 1
  category: Keyframe & image models
  summary: Use an open stills model (FLUX.1 schnell, Qwen-Image, SDXL, HiDream) for keyframes, then feed them to an I2V or first-last-frame model.
  topics:
  - FLUX
  - Qwen-Image
  - SDXL
- title: Wire it in ComfyUI, or train a LoRA
  phase: Week 2
  category: ComfyUI nodes & workflows
  summary: Install Kijai's wrappers, Video Helper Suite and GGUF nodes. If you need a consistent character, train a LoRA with musubi-tuner, diffusion-pipe or ai-toolkit.
  topics:
  - nodes
  - LoRA
- title: Add a talking face
  phase: Week 2
  category: Avatars & lip-sync
  summary: LivePortrait, Hallo 3, EchoMimic V2, FantasyTalking, Sonic, MuseTalk or LatentSync on your own GPU — or HeyGen's free plan for three short watermarked avatar clips a month.
  topics:
  - lip-sync
  - avatars
- title: Clean it up and cut it
  phase: Week 3
  category: Edit, upscale & cutout
  summary: Restore with SeedVR2, upscale with Video2X or Real-ESRGAN, smooth motion with RIFE or FILM, then cut in the free DaVinci Resolve, Kdenlive, Shotcut or OpenShot.
  topics:
  - upscale
  - edit
- title: Voice, subtitles, music
  phase: Week 3
  category: Voice, subtitles & TTS
  summary: Transcribe with Whisper or faster-whisper, speak with Kokoro, F5-TTS or XTTS, and add a track with Suno's daily credits, ACE-Step, YuE or MMAudio (check licences).
  topics:
  - TTS
  - music
  - subtitles
items:
- name: FreeAiVideo directory
  url: https://free-ai-video.vercel.app/tools/
  category: Start here
  badge: 92 local tools mapped
  description: The public catalogue of free local image and video tools that started this list. Search by name or category; every entry points at an official repo or model card.
  tags:
  - directory
  - local
  verified: '2026-12-02'
- name: Comfy Desktop
  url: https://comfy.org/download
  category: Start here
  badge: free official app
  description: The official Comfy Org desktop app for Mac, Windows and Linux. Install it on your machine and run the open video and image models on this page without building from source.
  tags:
  - local
  - ComfyUI
  verified: '2026-12-02'
- name: ComfyUI
  url: https://github.com/comfyanonymous/ComfyUI
  category: Start here
  badge: open source node UI
  description: The source project behind almost every local video workflow. A node graph for chaining open image and video models, ControlNets, upscalers and custom nodes.
  tags:
  - local
  - ComfyUI
  - open-source
  verified: '2026-12-02'
- name: ComfyUI Manager
  url: https://github.com/Comfy-Org/ComfyUI-Manager
  category: Start here
  badge: official plugin manager
  description: The official manager for installing and updating ComfyUI custom nodes from inside the UI, including the video packs listed below.
  tags:
  - ComfyUI
  - open-source
  verified: '2026-12-02'
- name: WanGP
  url: https://github.com/deepbeepmeep/WanGP
  category: Start here
  badge: one-click local UI
  description: A free open app that wraps Wan, Hunyuan, LTX and related open video models in a simpler interface than a raw ComfyUI graph.
  tags:
  - local
  - Wan
  verified: '2026-12-02'
- name: FramePack
  url: https://github.com/lllyasviel/FramePack
  category: Start here
  badge: open source · lllyasviel
  description: A local video generator by the maker of Forge and Fooocus, built to keep memory use in check so longer clips can run on a single consumer GPU.
  tags:
  - local
  verified: '2026-12-02'
- name: Draw Things
  url: https://drawthings.ai
  category: Start here
  badge: free on Mac, iPhone and iPad
  description: A free App Store app that runs open models entirely on your device, offline. The site lists image generation and image-to-video, with a free local edition and optional paid cloud compute.
  tags:
  - local
  - Apple
  verified: '2026-12-02'
- name: Pinokio
  url: https://github.com/pinokiocomputer/pinokio
  category: Start here
  badge: MIT · one-click installs
  description: A local browser-like app that installs and launches AI tools for you, including many image and video apps, so you spend less time fighting Python environments.
  tags:
  - local
  verified: '2026-12-02'
- name: Stability Matrix
  url: https://github.com/LykosAI/StabilityMatrix
  category: Start here
  badge: AGPL-3.0 launcher
  description: A free package manager for local AI image and video apps. Install ComfyUI, WebUI and others and keep models in one library.
  tags:
  - local
  verified: '2026-12-02'
- name: SwarmUI
  url: https://github.com/mcmonkeyprojects/SwarmUI
  category: Start here
  badge: MIT
  description: A friendly front end that can drive ComfyUI in the background for local image and video generation.
  tags:
  - local
  - ComfyUI
  verified: '2026-12-02'
- name: SD.Next
  url: https://github.com/vladmandic/sdnext
  category: Start here
  badge: Apache 2.0
  description: Vlad Mandic's all-in-one local UI. It can sit on Diffusers or other backends and run many current open image and video models.
  tags:
  - local
  verified: '2026-12-02'
- name: Stable Diffusion WebUI
  url: https://github.com/AUTOMATIC1111/stable-diffusion-webui
  category: Start here
  badge: AGPL-3.0
  description: The original Automatic1111 browser UI. Still a common way to run open image models for keyframes and start frames.
  tags:
  - local
  verified: '2026-12-02'
- name: Stable Diffusion WebUI Forge
  url: https://github.com/lllyasviel/stable-diffusion-webui-forge
  category: Start here
  badge: AGPL-3.0
  description: A well-known Automatic1111 fork focused on faster loading and lower VRAM for local image work.
  tags:
  - local
  verified: '2026-12-02'
- name: InvokeAI
  url: https://github.com/invoke-ai/InvokeAI
  category: Start here
  badge: Apache 2.0
  description: A polished local studio for image generation and canvas editing. The community edition is open source and runs on your machine.
  tags:
  - local
  verified: '2026-12-02'
- name: Fooocus
  url: https://github.com/lllyasviel/Fooocus
  category: Start here
  badge: GPL-3.0
  description: A simple local Midjourney-style interface. You focus on the prompt; the app handles many quality settings. Useful for stills you later animate.
  tags:
  - local
  verified: '2026-12-02'
- name: Easy Diffusion
  url: https://github.com/easydiffusion/easydiffusion
  category: Start here
  badge: free local installer
  description: A one-click local installer and browser UI for Stable Diffusion, aimed at people who want to start without a complicated setup. Read its licence before commercial use.
  tags:
  - local
  verified: '2026-12-02'
- name: Mochi Diffusion
  url: https://github.com/MochiDiffusion/MochiDiffusion
  category: Start here
  badge: native macOS
  description: A native Mac app that runs Stable Diffusion on Apple silicon using Apple's ML stack, fully on your machine. For stills and keyframes, not a video model itself.
  tags:
  - local
  - Apple
  verified: '2026-12-02'
- name: Krita AI Diffusion
  url: https://github.com/Acly/krita-ai-diffusion
  category: Start here
  badge: open source plugin
  description: An open plugin that brings local Stable Diffusion and compatible models into Krita, handy for painting and fixing start frames.
  tags:
  - local
  verified: '2026-12-02'
- name: Wan 2.1 official Space
  url: https://huggingface.co/spaces/Wan-AI/Wan2.1
  category: Start here
  badge: free Hugging Face demo
  description: The official Wan-AI browser demo of the open Wan 2.1 video model. Queue times vary; it is a demo, not a substitute for running the weights yourself.
  tags:
  - demo
  - Wan
  verified: '2026-12-02'
- name: LTX-2 official Space
  url: https://huggingface.co/spaces/Lightricks/ltx-2
  category: Start here
  badge: free Hugging Face demo
  description: 'Lightricks official browser demo of the open LTX-2 video model. Same caveat: a public Space, so expect a queue, and read the model licence before you rely on the output.'
  tags:
  - demo
  - LTX
  verified: '2026-12-02'
- name: LivePortrait official Space
  url: https://huggingface.co/spaces/KlingTeam/LivePortrait
  category: Start here
  badge: free Hugging Face demo
  description: The official LivePortrait demo Space, so you can try portrait animation in the browser before installing the repo locally.
  tags:
  - demo
  - avatars
  verified: '2026-12-02'
- name: Google Flow (Veo)
  url: https://flow.google.com/
  category: Free in the browser
  badge: 50 credits every day
  description: Google's browser studio for Veo and Omni. With or without a paid Google AI plan you get 50 Flow credits a day that do not roll over. Veo 3.1 Lite costs 10 credits for a 4, 6 or 8 second 720p clip (5 credits on Ultra), so a free account can typically make five Lite clips a day. Between about 2pm and 5pm UTC, video generation may be blocked unless you subscribe. Costs can change; check Settings in the prompt box.
  tags:
  - cloud
  - text-to-video
  - image-to-video
  verified: '2026-12-02'
  source: https://support.google.com/flow/answer/16526234?hl=en
- name: Krea
  url: https://www.krea.ai/pricing
  category: Free in the browser
  badge: 100 units a day
  description: A $0 plan with 100 compute units every day, access to selected models and features (the page lists Seedance, Kling, Krea and others among plan models), and a daily refill. Once the daily allowance is gone you wait or upgrade. Rollover rules on the page apply to paid plans, not this daily free bucket.
  tags:
  - cloud
  - text-to-video
  verified: '2026-12-02'
- name: Hailuo AI
  url: https://hailuoai.video/
  category: Free in the browser
  badge: 3-day unlimited welcome
  description: MiniMax's video site (H3 is the current flagship). New users get three days of unlimited generations with no credit cap, then move to the free plan, where how much you can make depends on leftover credits. The site does not publish a standing daily credit number. Paid plans advertise watermark-free downloads.
  tags:
  - cloud
  - text-to-video
  - image-to-video
  verified: '2026-12-02'
- name: Dreamina
  url: https://dreamina.capcut.com/
  category: Free in the browser
  badge: free daily credits, amount not published
  description: ByteDance's Dreamina studio for images and video (including Seedance). The official FAQ says it provides free daily credits for generating images and videos with no upfront payment. It does not state how many credits you get each day.
  tags:
  - cloud
  - text-to-video
  verified: '2026-12-02'
- name: Vidu
  url: https://www.vidu.com/pricing
  category: Free in the browser
  badge: free credits, amount not published
  description: A free plan is listed, and Vidu's own FAQ says all users receive a set amount of free credits to generate videos at no cost, plus daily-login credit gifts. The standing number is not published on the pricing page. Some features are reserved for paid plans (the UI mentions 800+ monthly credits after an upgrade).
  tags:
  - cloud
  - text-to-video
  verified: '2026-12-02'
- name: Pika
  url: https://pika.art/pricing
  category: Free in the browser
  badge: free plan · no watermark
  description: A $0 plan that includes every model and exports with no watermark. It does not include a commercial licence, and the page describes the free tier as trying models with credit packs rather than a monthly credit allotment. Paid plans start at $10 a month (or $8 billed yearly).
  tags:
  - cloud
  - text-to-video
  verified: '2026-12-02'
- name: Runway
  url: https://runway.com/pricing
  category: Free in the browser
  badge: 125 credits, once
  description: Free forever at $0, with 125 one-time credits that do not expire, 5GB of storage, and a selection of generative creative models. The free card does not promise every video model; access to all AI video and image models is listed from the paid Standard plan up.
  tags:
  - cloud
  verified: '2026-12-02'
- name: LTX Studio
  url: https://ltx.io/studio/pricing
  category: Free in the browser
  badge: free plan, limited use
  description: Lightricks browser studio, built on its open LTX models. The pricing page includes a free plan to try LTX Studio with limited usage. It does not state a credit number for that free tier; paid plans start at 8,000 credits a month and list no watermarking.
  tags:
  - cloud
  - LTX
  verified: '2026-12-02'
- name: HeyGen
  url: https://www.heygen.com/pricing
  category: Free in the browser
  badge: 3 videos a month
  description: 'A $0 plan for trying AI avatars: 3 watermarked videos a month, each up to 1 minute, with Avatar 6, Video Agent, one custom avatar and 500+ stock presenters, in 30+ languages. 1080p and no branding start on the paid Creator plan.'
  tags:
  - cloud
  - avatars
  verified: '2026-12-02'
- name: CapCut (free plan)
  url: https://www.capcut.com/pricing
  category: Free in the browser
  badge: free editor
  description: The free plan is $0 and covers templates and basic editing tools. AI video generation (Seedance and monthly AI credits) is listed on the paid Pro plan, not on Free, so treat this as a free editor you can cut generated clips in, not a free generator.
  tags:
  - editor
  - free app
  verified: '2026-12-02'
- name: Wan 2.2 TI2V 5B
  url: https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B
  category: Open video models
  badge: Apache 2.0 · 720p 24fps
  description: Alibaba's compact Wan 2.2 model that does both text-to-video and image-to-video at 720p, 24 fps. The card says it can run on a consumer RTX 4090. Weights are free to download under Apache 2.0.
  tags:
  - open-weight
  - Wan
  - text-to-video
  - image-to-video
  verified: '2026-12-02'
- name: Wan 2.2 T2V A14B
  url: https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B
  category: Open video models
  badge: Apache 2.0 · text-to-video
  description: 'The larger Wan 2.2 mixture-of-experts text-to-video model. Stronger than the 5B, and heavier: you will want plenty of VRAM or a quantized build in ComfyUI or WanGP.'
  tags:
  - open-weight
  - Wan
  - text-to-video
  verified: '2026-12-02'
- name: Wan 2.2 I2V A14B
  url: https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B
  category: Open video models
  badge: Apache 2.0 · image-to-video
  description: 'The matching Wan 2.2 image-to-video weights: animate a still into a clip. Same Apache 2.0 licence as the rest of the 2.2 family.'
  tags:
  - open-weight
  - Wan
  - image-to-video
  verified: '2026-12-02'
- name: Wan 2.1 T2V 14B
  url: https://huggingface.co/Wan-AI/Wan2.1-T2V-14B
  category: Open video models
  badge: Apache 2.0 · text-to-video
  description: The original large official Wan 2.1 text-to-video model. Still widely used locally, Apache 2.0, and a heavier download than the 1.3B.
  tags:
  - open-weight
  - Wan
  - text-to-video
  verified: '2026-12-02'
- name: Wan 2.1 I2V 14B 720P
  url: https://huggingface.co/Wan-AI/Wan2.1-I2V-14B-720P
  category: Open video models
  badge: Apache 2.0 · 720p I2V
  description: Official Wan 2.1 14B image-to-video weights at 720p. Apache 2.0, free to download and run locally.
  tags:
  - open-weight
  - Wan
  - image-to-video
  verified: '2026-12-02'
- name: Wan 2.1 I2V 14B 480P
  url: https://huggingface.co/Wan-AI/Wan2.1-I2V-14B-480P
  category: Open video models
  badge: Apache 2.0 · 480p I2V
  description: The 480p official Wan 2.1 image-to-video weights. Lighter than the 720p 14B package, useful on smaller GPUs.
  tags:
  - open-weight
  - Wan
  - image-to-video
  verified: '2026-12-02'
- name: Wan 2.1 T2V 1.3B
  url: https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B
  category: Open video models
  badge: Apache 2.0 · small GPU
  description: The small official Wan 2.1 text-to-video model. Quality is below the 14B and 2.2 models, but it is the one most likely to fit a modest local GPU.
  tags:
  - open-weight
  - Wan
  - text-to-video
  verified: '2026-12-02'
- name: Wan 2.1 VACE 14B
  url: https://huggingface.co/Wan-AI/Wan2.1-VACE-14B
  category: Open video models
  badge: Apache 2.0 · video editing
  description: 'Wan 2.1 VACE (Video All-in-one Creation and Editing) 14B: an official variant for editing and controllable video, not just plain text-to-video. Follow the licence on the card.'
  tags:
  - open-weight
  - Wan
  - editing
  verified: '2026-12-02'
- name: Wan 2.1 VACE 1.3B
  url: https://huggingface.co/Wan-AI/Wan2.1-VACE-1.3B
  category: Open video models
  badge: Apache 2.0 · smaller VACE
  description: The 1.3B official VACE checkpoint, a lighter way to try Wan's editing and control features on a smaller GPU.
  tags:
  - open-weight
  - Wan
  - editing
  verified: '2026-12-02'
- name: Wan 2.1 FLF2V 14B 720P
  url: https://huggingface.co/Wan-AI/Wan2.1-FLF2V-14B-720P
  category: Open video models
  badge: Apache 2.0 · first-last frame
  description: 'Official Wan 2.1 first-and-last-frame to video at 720p: give it a start and end still and it interpolates the clip between them.'
  tags:
  - open-weight
  - Wan
  - image-to-video
  verified: '2026-12-02'
- name: Wan 2.1 Fun InP 14B
  url: https://huggingface.co/alibaba-pai/Wan2.1-Fun-V1.1-14B-InP
  category: Open video models
  badge: open weights · inpainting
  description: Alibaba PAI's Wan 2.1 Fun inpainting variant (V1.1 14B). Use it when you need to edit or extend regions inside a clip. Follow the licence on the card.
  tags:
  - open-weight
  - Wan
  - editing
  verified: '2026-12-02'
- name: Wan 2.1 Fun Control 14B
  url: https://huggingface.co/alibaba-pai/Wan2.1-Fun-14B-Control
  category: Open video models
  badge: open weights · control
  description: Alibaba PAI's Wan 2.1 Fun Control 14B, for guided video generation. Free to download; read the card for the exact licence.
  tags:
  - open-weight
  - Wan
  - control
  verified: '2026-12-02'
- name: LTX-2.5
  url: https://huggingface.co/Lightricks/LTX-2.5
  category: Open video models
  badge: LTX 2.x community licence
  description: Lightricks current open video model (text and image to video). Free to download after you accept the LTX 2.x Community License on the card; read that licence before any commercial use.
  tags:
  - open-weight
  - LTX
  - text-to-video
  - image-to-video
  verified: '2026-12-02'
- name: LTX-2.3
  url: https://huggingface.co/Lightricks/LTX-2.3
  category: Open video models
  badge: LTX community licence
  description: The previous official LTX-2.3 open video weights. Still useful if a workflow is pinned to this release. Same family of community licences as later LTX cards.
  tags:
  - open-weight
  - LTX
  verified: '2026-12-02'
- name: LTX-2
  url: https://huggingface.co/Lightricks/LTX-2
  category: Open video models
  badge: LTX community licence
  description: The original LTX-2 open weights from Lightricks, with an official Hugging Face Space if you want a browser demo first.
  tags:
  - open-weight
  - LTX
  verified: '2026-12-02'
- name: LTX-Video (1.x)
  url: https://huggingface.co/Lightricks/LTX-Video
  category: Open video models
  badge: open weights
  description: Lightricks earlier LTX-Video model family, the predecessor to LTX-2. Still referenced by many ComfyUI graphs. Follow the licence on the card.
  tags:
  - open-weight
  - LTX
  verified: '2026-12-02'
- name: HunyuanVideo 1.5
  url: https://huggingface.co/tencent/HunyuanVideo-1.5
  category: Open video models
  badge: Hunyuan community licence
  description: Tencent's current open video model. The card describes 720p generation and a super-resolution pass up to 1080p, and quotes about 75 seconds for a clip on an RTX 4090 with the distilled path.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: HunyuanVideo
  url: https://huggingface.co/tencent/HunyuanVideo
  category: Open video models
  badge: Hunyuan community licence
  description: The original HunyuanVideo open weights. Superseded in quality by 1.5 for most new work, but still widely used in existing workflows.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: HunyuanVideo I2V
  url: https://huggingface.co/tencent/HunyuanVideo-I2V
  category: Open video models
  badge: Hunyuan community licence
  description: 'Official Hunyuan image-to-video weights: animate a still with the Hunyuan stack. Accept the community licence on the card before you download.'
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: HunyuanVideo-Avatar
  url: https://huggingface.co/tencent/HunyuanVideo-Avatar
  category: Open video models
  badge: Hunyuan community licence
  description: Tencent's open avatar and talking-character variant of HunyuanVideo. Use it when you want a character to speak or move, then read the community licence before publishing.
  tags:
  - open-weight
  - avatars
  verified: '2026-12-02'
- name: HunyuanCustom
  url: https://huggingface.co/tencent/HunyuanCustom
  category: Open video models
  badge: Hunyuan community licence
  description: Official HunyuanCustom weights for subject-consistent customised video. Free to download after you follow the licence on the card.
  tags:
  - open-weight
  - identity
  verified: '2026-12-02'
- name: SkyReels V1
  url: https://huggingface.co/Skywork/SkyReels-V1-Hunyuan-T2V
  category: Open video models
  badge: Apache 2.0
  description: Skywork's first open text-to-video model, built on Hunyuan and released under Apache 2.0.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: SkyReels V2 T2V 14B 720P
  url: https://huggingface.co/Skywork/SkyReels-V2-T2V-14B-720P
  category: Open video models
  badge: open weights · 720p
  description: SkyReels V2 text-to-video 14B at 720p. A newer official Skywork checkpoint; follow the licence on the card.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: SkyReels V2 I2V 14B 720P
  url: https://huggingface.co/Skywork/SkyReels-V2-I2V-14B-720P
  category: Open video models
  badge: open weights · 720p I2V
  description: The matching SkyReels V2 image-to-video 14B 720p weights.
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: SkyReels V2 DF 14B 720P
  url: https://huggingface.co/Skywork/SkyReels-V2-DF-14B-720P
  category: Open video models
  badge: open weights · diffusion forcing
  description: SkyReels V2 Diffusion Forcing 14B 720p, an official variant aimed at longer or more controllable generations. Read the card for how it differs from the plain T2V build.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: CogVideoX-2B
  url: https://huggingface.co/zai-org/CogVideoX-2b
  category: Open video models
  badge: Apache 2.0
  description: Zhipu's smaller CogVideoX text-to-video model. Apache 2.0, lighter than the 5B, and a sensible first local CogVideoX build.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: CogVideoX-5B
  url: https://huggingface.co/zai-org/CogVideoX-5b
  category: Open video models
  badge: CogVideoX licence
  description: 'The larger CogVideoX text-to-video model. Stronger than the 2B, and it uses a different (non-Apache) licence: read the official card before commercial use.'
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: CogVideoX-5B I2V
  url: https://huggingface.co/zai-org/CogVideoX-5b-I2V
  category: Open video models
  badge: CogVideoX licence
  description: Official CogVideoX 5B image-to-video weights. Same licence family as the 5B text model; follow the card.
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: CogVideoX1.5-5B
  url: https://huggingface.co/zai-org/CogVideoX1.5-5B
  category: Open video models
  badge: open weights
  description: The 1.5 generation of CogVideoX at 5B, an official newer checkpoint from Zhipu. Follow the licence on the card.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Mochi 1
  url: https://huggingface.co/genmo/mochi-1-preview
  category: Open video models
  badge: Apache 2.0
  description: Genmo's open text-to-video model. Weights are Apache 2.0. The official card's example pipeline is a 480 by 848 clip; you will need a serious GPU.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Open-Sora v2
  url: https://huggingface.co/hpcai-tech/Open-Sora-v2
  category: Open video models
  badge: Apache 2.0
  description: HPC-AI's open reimplementation of a Sora-style pipeline. Apache 2.0 weights, aimed at researchers and people running their own stack.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Open-Sora-Plan v1.3
  url: https://huggingface.co/LanguageBind/Open-Sora-Plan-v1.3.0
  category: Open video models
  badge: open weights
  description: PKU-Yuan / LanguageBind's Open-Sora-Plan v1.3 weights, another fully open text-to-video stack you can run locally. Follow the card.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: MiniMax H3 (open weights)
  url: https://huggingface.co/MiniMaxAI/MiniMax-H3
  category: Open video models
  badge: H3 community licence
  description: The open weights behind Hailuo's H3 model. The card says it can generate video with native stereo audio, at up to 2K and 15 seconds. This is a large model, not a laptop toy.
  tags:
  - open-weight
  - text-to-video
  - image-to-video
  verified: '2026-12-02'
- name: NVIDIA Cosmos 1.0 7B
  url: https://huggingface.co/nvidia/Cosmos-1.0-Diffusion-7B-Text2World
  category: Open video models
  badge: NVIDIA open model licence
  description: NVIDIA's 7B Cosmos Text2World diffusion model. Free to download after you accept the NVIDIA Open Model License; read that licence before any commercial or product use.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Allegro
  url: https://huggingface.co/rhymes-ai/Allegro
  category: Open video models
  badge: open weights
  description: Rhymes AI's open Allegro text-to-video model. Free to download; follow the licence on the official card.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Kandinsky 5.0 T2V Lite
  url: https://huggingface.co/kandinskylab/Kandinsky-5.0-T2V-Lite-sft-5s-Diffusers
  category: Open video models
  badge: open weights · about 5s
  description: The official Kandinsky 5.0 text-to-video Lite (supervised fine-tune, about 5 seconds) in Diffusers format. Follow the licence on the card.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: MAGI-1
  url: https://huggingface.co/sand-ai/MAGI-1
  category: Open video models
  badge: open weights
  description: Sand AI's official MAGI-1 open video model. Free to download from the official card; read the licence before you ship anything.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: ConsisID
  url: https://huggingface.co/BestWishYsh/ConsisID-preview
  category: Open video models
  badge: open weights · identity
  description: An open consistent-identity video model (preview card). Useful when you need the same face or character to hold across frames. Follow the licence on the card.
  tags:
  - open-weight
  - identity
  verified: '2026-12-02'
- name: ModelScope T2V 1.7B
  url: https://huggingface.co/ali-vilab/text-to-video-ms-1.7b
  category: Open video models
  badge: open weights · compact
  description: The classic ModelScope 1.7B text-to-video model from Alibaba's VILAB. Small, older, and still a common first local experiment.
  tags:
  - open-weight
  - text-to-video
  verified: '2026-12-02'
- name: Stable Video Diffusion XT
  url: https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt
  category: Open video models
  badge: Stability community licence
  description: Stability's well-known image-to-video model (XT). Free to download after you accept the licence on the card; it is not a blank cheque for every commercial use.
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: Stable Video Diffusion
  url: https://huggingface.co/stabilityai/stable-video-diffusion-img2vid
  category: Open video models
  badge: Stability community licence
  description: 'The shorter official SVD image-to-video weights, lighter than XT. Same licence family: read the card.'
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: Stable Video 4D
  url: https://huggingface.co/stabilityai/sv4d
  category: Open video models
  badge: Stability community licence
  description: Stability's SV4D model for novel-view / 4D-style video from a still. Official card, community licence.
  tags:
  - open-weight
  - image-to-video
  verified: '2026-12-02'
- name: FLUX.2 [klein] 4B
  url: https://huggingface.co/black-forest-labs/FLUX.2-klein-4B
  category: Keyframe & image models
  badge: open weights · 4B
  description: Black Forest Labs compact FLUX.2 [klein] 4B image model. A practical local size for start and end frames you later feed to an image-to-video model. Follow the licence on the card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.2 [klein] base 4B
  url: https://huggingface.co/black-forest-labs/FLUX.2-klein-base-4B
  category: Keyframe & image models
  badge: open weights · base
  description: The base (non-distilled) 4B FLUX.2 [klein] weights. Same job as the klein 4B, with a different quality and speed trade-off. Read the card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.2 [klein] 9B
  url: https://huggingface.co/black-forest-labs/FLUX.2-klein-9B
  category: Keyframe & image models
  badge: open weights · 9B
  description: The larger 9B FLUX.2 [klein] image model, still aimed at local boxes, for sharper keyframes than the 4B.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.2 [dev]
  url: https://huggingface.co/black-forest-labs/FLUX.2-dev
  category: Keyframe & image models
  badge: dev licence
  description: 'The full FLUX.2 [dev] image model. Stronger, heavier, and typically under BFL''s dev licence: read the card before any commercial work.'
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.1 [schnell]
  url: https://huggingface.co/black-forest-labs/FLUX.1-schnell
  category: Keyframe & image models
  badge: Apache 2.0
  description: The fast, Apache 2.0 FLUX.1 [schnell] image model. A standard choice for quick keyframes you own more freely than the dev builds.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.1 [dev]
  url: https://huggingface.co/black-forest-labs/FLUX.1-dev
  category: Keyframe & image models
  badge: dev licence
  description: FLUX.1 [dev], still a widely used local image model for stills and start frames. The dev licence is not Apache; follow the official card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.1 Kontext [dev]
  url: https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev
  category: Keyframe & image models
  badge: dev licence · edit
  description: FLUX.1 Kontext [dev] for editing an existing image from a prompt, useful when you need to adjust a keyframe without regenerating it.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.1 Krea [dev]
  url: https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev
  category: Keyframe & image models
  badge: dev licence
  description: The Krea-tuned FLUX.1 [dev] image model. Official BFL card; same family of dev-licence restrictions.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FLUX.1 Fill [dev]
  url: https://huggingface.co/black-forest-labs/FLUX.1-Fill-dev
  category: Keyframe & image models
  badge: dev licence · inpaint
  description: FLUX.1 Fill [dev] for inpainting and filling regions of a still, handy before you send a frame to image-to-video.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Z-Image-Turbo
  url: https://huggingface.co/Tongyi-MAI/Z-Image-Turbo
  category: Keyframe & image models
  badge: open weights · fast
  description: Tongyi's fast Z-Image-Turbo model. A quick local stills generator for keyframes. Follow the licence on the card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Z-Image
  url: https://huggingface.co/Tongyi-MAI/Z-Image
  category: Keyframe & image models
  badge: open weights
  description: The full official Z-Image model from Tongyi-MAI, for higher-quality stills than the turbo build.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image-2512
  url: https://huggingface.co/Qwen/Qwen-Image-2512
  category: Keyframe & image models
  badge: open weights
  description: Alibaba's current Qwen-Image release (2512). Strong at text-in-image and detailed stills you can later animate.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image
  url: https://huggingface.co/Qwen/Qwen-Image
  category: Keyframe & image models
  badge: open weights
  description: The original official Qwen-Image model, still a solid local generator for start frames.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image 2.1
  url: https://huggingface.co/Qwen/Qwen-Image-2.1
  category: Keyframe & image models
  badge: open weights
  description: Qwen-Image 2.1, an official mid-cycle checkpoint in the Qwen-Image line.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image-Edit
  url: https://huggingface.co/Qwen/Qwen-Image-Edit
  category: Keyframe & image models
  badge: open weights · edit
  description: 'Official Qwen image-editing weights: change a still with a prompt, then feed it to an I2V model.'
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image-Edit-2509
  url: https://huggingface.co/Qwen/Qwen-Image-Edit-2509
  category: Keyframe & image models
  badge: open weights · edit
  description: The 2509 official Qwen-Image-Edit release, a later editing checkpoint.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Qwen-Image-Layered
  url: https://huggingface.co/Qwen/Qwen-Image-Layered
  category: Keyframe & image models
  badge: open weights · layers
  description: Qwen-Image-Layered, for layered stills that are easier to composite or mask before animation.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Diffusion XL
  url: https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0
  category: Keyframe & image models
  badge: open weights · SDXL
  description: Stability's SDXL base 1.0, still the workhorse for local keyframes, ControlNet and IP-Adapter stacks.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: SDXL Turbo
  url: https://huggingface.co/stabilityai/sdxl-turbo
  category: Keyframe & image models
  badge: open weights · fast
  description: A distilled SDXL for very fast stills, useful when you are iterating start frames.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: SDXL-Lightning
  url: https://huggingface.co/ByteDance/SDXL-Lightning
  category: Keyframe & image models
  badge: open weights · few-step
  description: ByteDance's few-step SDXL Lightning weights, for quick local stills.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Diffusion 3.5 Medium
  url: https://huggingface.co/stabilityai/stable-diffusion-3.5-medium
  category: Keyframe & image models
  badge: Stability community licence
  description: 'SD 3.5 Medium: a mid-size official stills model. Accept the Stability community licence on the card.'
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Diffusion 3.5 Large
  url: https://huggingface.co/stabilityai/stable-diffusion-3.5-large
  category: Keyframe & image models
  badge: Stability community licence
  description: SD 3.5 Large, the heavier official stills model in the 3.5 line. Same community-licence rules.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Diffusion 3.5 Large Turbo
  url: https://huggingface.co/stabilityai/stable-diffusion-3.5-large-turbo
  category: Keyframe & image models
  badge: Stability community licence
  description: The turbo (faster) official SD 3.5 Large build, for quicker keyframes.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Diffusion 1.5
  url: https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5
  category: Keyframe & image models
  badge: CreativeML Open RAIL-M
  description: The classic SD 1.5 weights, still what many ControlNets and older video extensions expect.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: AuraFlow v0.3
  url: https://huggingface.co/fal/AuraFlow-v0.3
  category: Keyframe & image models
  badge: open weights
  description: fal's AuraFlow v0.3 image model, an official open card for local stills; confirm the licence on the page.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: HiDream-I1 Full
  url: https://huggingface.co/HiDream-ai/HiDream-I1-Full
  category: Keyframe & image models
  badge: open weights
  description: HiDream I1 Full, a large official image model useful for detailed keyframes. Follow the card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: HiDream-I1 Fast
  url: https://huggingface.co/HiDream-ai/HiDream-I1-Fast
  category: Keyframe & image models
  badge: open weights · fast
  description: The faster official HiDream I1 build, for quicker stills than the Full weights.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: HunyuanImage 2.1
  url: https://huggingface.co/tencent/HunyuanImage-2.1
  category: Keyframe & image models
  badge: Hunyuan community licence
  description: Tencent's HunyuanImage 2.1 stills model, a natural pair with HunyuanVideo if you want a matching look.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: HunyuanImage 3.0
  url: https://huggingface.co/tencent/HunyuanImage-3.0
  category: Keyframe & image models
  badge: Hunyuan community licence
  description: 'The newer official HunyuanImage 3.0 stills model. Community licence: read the card.'
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: PixArt-Sigma
  url: https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS
  category: Keyframe & image models
  badge: open weights
  description: PixArt-Sigma at 1024, a well-known open stills model for detailed keyframes.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Lumina-Image 2.0
  url: https://huggingface.co/Alpha-VLLM/Lumina-Image-2.0
  category: Keyframe & image models
  badge: open weights
  description: Alpha-VLLM's Lumina-Image 2.0, an official open stills model.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Kolors
  url: https://huggingface.co/Kwai-Kolors/Kolors
  category: Keyframe & image models
  badge: open weights
  description: Kuaishou's Kolors image model, often used for stylised stills you later animate.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Janus-Pro-7B
  url: https://huggingface.co/deepseek-ai/Janus-Pro-7B
  category: Keyframe & image models
  badge: open weights
  description: DeepSeek's Janus-Pro-7B, a unified understanding and generation model that can also produce stills for a video pipeline.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Sana 1600M
  url: https://huggingface.co/Efficient-Large-Model/Sana_1600M_1024px_BF16
  category: Keyframe & image models
  badge: open weights · 1024px
  description: Sana 1600M at 1024px, a relatively efficient official stills model.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Playground v2.5
  url: https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic
  category: Keyframe & image models
  badge: open weights
  description: Playground v2.5 aesthetic 1024px weights, a favourite for polished keyframes.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Kandinsky 3
  url: https://huggingface.co/kandinsky-community/kandinsky-3
  category: Keyframe & image models
  badge: open weights
  description: Kandinsky 3 stills weights, the image-side counterpart if you also try Kandinsky video models.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Stable Cascade
  url: https://huggingface.co/stabilityai/stable-cascade
  category: Keyframe & image models
  badge: Stability community licence
  description: Stability's Cascade stills stack. Official card; community licence.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: FIBO
  url: https://huggingface.co/briaai/FIBO
  category: Keyframe & image models
  badge: open weights
  description: 'BRIA''s official FIBO image model. Read the card: BRIA licences can include use restrictions.'
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: LongCat-Image
  url: https://huggingface.co/meituan-longcat/LongCat-Image
  category: Keyframe & image models
  badge: open weights
  description: Meituan LongCat-Image, an official stills model for local keyframes.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: ERNIE-Image
  url: https://huggingface.co/baidu/ERNIE-Image
  category: Keyframe & image models
  badge: open weights
  description: Baidu's official ERNIE-Image model. Follow the licence on the card.
  tags:
  - open-weight
  - keyframes
  verified: '2026-12-02'
- name: Kijai Wan Video Wrapper
  url: https://github.com/kijai/ComfyUI-WanVideoWrapper
  category: ComfyUI nodes & workflows
  badge: ComfyUI custom nodes
  description: Kijai's widely used ComfyUI wrapper for Wan video models, including later 2.x builds. Install it through ComfyUI Manager.
  tags:
  - ComfyUI
  - Wan
  verified: '2026-12-02'
- name: Kijai Hunyuan Video Wrapper
  url: https://github.com/kijai/ComfyUI-HunyuanVideoWrapper
  category: ComfyUI nodes & workflows
  badge: ComfyUI custom nodes
  description: The matching Kijai wrapper for HunyuanVideo inside ComfyUI.
  tags:
  - ComfyUI
  verified: '2026-12-02'
- name: Kijai KJNodes
  url: https://github.com/kijai/ComfyUI-KJNodes
  category: ComfyUI nodes & workflows
  badge: ComfyUI custom nodes
  description: Kijai's general-purpose ComfyUI node pack, a common dependency in video workflows.
  tags:
  - ComfyUI
  verified: '2026-12-02'
- name: ComfyUI Video Helper Suite
  url: https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite
  category: ComfyUI nodes & workflows
  badge: load and save video
  description: 'Kosinkadink''s Video Helper Suite: the standard ComfyUI nodes for loading, combining and saving video, used in almost every local video graph.'
  tags:
  - ComfyUI
  verified: '2026-12-02'
- name: ComfyUI-GGUF
  url: https://github.com/city96/ComfyUI-GGUF
  category: ComfyUI nodes & workflows
  badge: run GGUF quants
  description: city96's ComfyUI nodes for loading GGUF-quantised models, so large video and image weights can fit on a smaller GPU.
  tags:
  - ComfyUI
  - quantization
  verified: '2026-12-02'
- name: ComfyUI Frame Interpolation
  url: https://github.com/Fannovel16/ComfyUI-Frame-Interpolation
  category: ComfyUI nodes & workflows
  badge: RIFE and friends
  description: ComfyUI nodes for frame interpolation (RIFE and similar), so you can smooth a generated clip without leaving the graph.
  tags:
  - ComfyUI
  - interpolation
  verified: '2026-12-02'
- name: ComfyUI ControlNet Aux
  url: https://github.com/Fannovel16/comfyui_controlnet_aux
  category: ComfyUI nodes & workflows
  badge: preprocessors
  description: 'The standard ControlNet preprocessor pack for ComfyUI: depth, edges, pose and more, which you need for controlled stills and video.'
  tags:
  - ComfyUI
  - ControlNet
  verified: '2026-12-02'
- name: ComfyUI IPAdapter plus
  url: https://github.com/cubiq/ComfyUI_IPAdapter_plus
  category: ComfyUI nodes & workflows
  badge: style and identity
  description: cubiq's IP-Adapter nodes for ComfyUI, used to lock a face, product or style across keyframes.
  tags:
  - ComfyUI
  - identity
  verified: '2026-12-02'
- name: ComfyUI Impact Pack
  url: https://github.com/ltdrdata/ComfyUI-Impact-Pack
  category: ComfyUI nodes & workflows
  badge: detail and segment
  description: 'The Impact Pack: detection, segmentation and detailer nodes that often sit in video and upscale graphs.'
  tags:
  - ComfyUI
  verified: '2026-12-02'
- name: Comfy Registry
  url: https://registry.comfy.org/
  category: ComfyUI nodes & workflows
  badge: official node registry
  description: The official Comfy Org registry of custom nodes and workflows. Search here before you paste a random pack into your install.
  tags:
  - ComfyUI
  - docs
  verified: '2026-12-02'
- name: musubi-tuner
  url: https://github.com/kohya-ss/musubi-tuner
  category: Train LoRAs
  badge: open source · Kohya
  description: Kohya's musubi-tuner, a current open trainer aimed at newer video and image stacks (including Wan-family fine-tunes). Run it locally; you need a GPU and a dataset you have the rights to use.
  tags:
  - training
  - open-source
  verified: '2026-12-02'
- name: diffusion-pipe
  url: https://github.com/tdrussell/diffusion-pipe
  category: Train LoRAs
  badge: open source trainer
  description: An open training pipeline used in the community for fine-tuning large image and video diffusion models, including Hunyuan and Wan-class work.
  tags:
  - training
  - open-source
  verified: '2026-12-02'
- name: ai-toolkit
  url: https://github.com/ostris/ai-toolkit
  category: Train LoRAs
  badge: open source · Ostris
  description: Ostris ai-toolkit, a popular open LoRA and fine-tune toolkit for current image (and some video) models, with a relatively approachable UI.
  tags:
  - training
  - LoRA
  verified: '2026-12-02'
- name: kohya_ss
  url: https://github.com/bmaltais/kohya_ss
  category: Train LoRAs
  badge: open source GUI
  description: The well-known GUI around Kohya's sd-scripts, still the standard local way to train LoRAs on SDXL and similar stills models for a consistent character or style.
  tags:
  - training
  - LoRA
  verified: '2026-12-02'
- name: sd-scripts
  url: https://github.com/kohya-ss/sd-scripts
  category: Train LoRAs
  badge: open source · Kohya
  description: Kohya's sd-scripts, the command-line trainer behind many LoRA tutorials. Use it when you want the scripts without the GUI.
  tags:
  - training
  - LoRA
  verified: '2026-12-02'
- name: LivePortrait
  url: https://github.com/KlingAIResearch/LivePortrait
  category: Avatars & lip-sync
  badge: open source
  description: 'Kuaishou / Kling AI Research''s open portrait animator: a photo or short video plus motion, running on your own GPU.'
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Hallo
  url: https://github.com/fudan-generative-vision/hallo
  category: Avatars & lip-sync
  badge: open source
  description: 'Fudan''s Hallo: an open talking-head project that drives a still portrait from audio. Run it locally.'
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Hallo2
  url: https://github.com/fudan-generative-vision/hallo2
  category: Avatars & lip-sync
  badge: open source
  description: The official Hallo2 follow-up, with longer and higher-quality portrait animation than the first Hallo release.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Hallo3
  url: https://github.com/fudan-generative-vision/hallo3
  category: Avatars & lip-sync
  badge: open source
  description: Hallo3, the latest official Fudan portrait-animation repo in the Hallo line.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: EchoMimic
  url: https://github.com/antgroup/echomimic
  category: Avatars & lip-sync
  badge: open source · Ant Group
  description: 'Ant Group''s EchoMimic: open audio-driven portrait animation you run locally.'
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: EchoMimicV2
  url: https://github.com/antgroup/echomimic_v2
  category: Avatars & lip-sync
  badge: open source
  description: The official EchoMimic V2 repo, a later and stronger audio-driven portrait model from the same team.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: FantasyTalking
  url: https://github.com/Fantasy-AMAP/fantasy-talking
  category: Avatars & lip-sync
  badge: open source
  description: AMAP's FantasyTalking, an open talking-character project for driving a portrait or character from audio.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Sonic
  url: https://github.com/jixiaozhong/Sonic
  category: Avatars & lip-sync
  badge: open source
  description: An open audio-driven talking-head model (Sonic) with an official public repo. Run it locally; check the licence in the repository.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: SadTalker
  url: https://github.com/OpenTalker/SadTalker
  category: Avatars & lip-sync
  badge: open source
  description: 'A well-known open talking-head project: one face image plus audio, and it produces a lip-synced clip. Older than LivePortrait, still widely used.'
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: MuseTalk
  url: https://github.com/TMElyralab/MuseTalk
  category: Avatars & lip-sync
  badge: open source
  description: An open lip-sync model from Tencent's LYRA lab that edits the mouth region so a face can follow a new soundtrack, in real time on a suitable GPU.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: LatentSync
  url: https://github.com/bytedance/LatentSync
  category: Avatars & lip-sync
  badge: open source · ByteDance
  description: ByteDance's open lip-sync method built on Stable Diffusion. Run it from the official repo, or try the public Hugging Face Space for a quick demo.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
  source: https://huggingface.co/spaces/fffiloni/LatentSync
- name: Wav2Lip
  url: https://github.com/Rudrabha/Wav2Lip
  category: Avatars & lip-sync
  badge: open source classic
  description: The classic open lip-sync model. Older, lighter, and still a common local baseline when you only need the mouth to match a track.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Moore-AnimateAnyone
  url: https://github.com/MooreThreads/Moore-AnimateAnyone
  category: Avatars & lip-sync
  badge: open source
  description: Moore Threads open AnimateAnyone implementation for full-body character animation from a reference still and pose or video.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: Open-AnimateAnyone
  url: https://github.com/guoqincode/Open-AnimateAnyone
  category: Avatars & lip-sync
  badge: open source
  description: A widely used open reimplementation of AnimateAnyone for local character animation.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: GeneFace++
  url: https://github.com/yerfor/GeneFacePlusPlus
  category: Avatars & lip-sync
  badge: open source
  description: An open 3D talking-face project (GeneFace++) for higher-quality head animation than simple 2D lip-sync, run locally.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: VideoReTalking
  url: https://github.com/OpenTalker/video-retalking
  category: Avatars & lip-sync
  badge: open source
  description: 'OpenTalker''s video-retalking repo: take an existing talking-head clip and restamp the lips to a new audio track.'
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: SeedVR2 7B
  url: https://huggingface.co/ByteDance-Seed/SeedVR2-7B
  category: Edit, upscale & cutout
  badge: Apache 2.0 · video repair
  description: ByteDance-Seed's open video restoration model. Use it locally (it is in the ComfyUI catalog) to clean up and sharpen generated or real footage.
  tags:
  - open-weight
  - upscale
  verified: '2026-12-02'
- name: Video2X
  url: https://github.com/k4yt3x/video2x
  category: Edit, upscale & cutout
  badge: open source video upscaler
  description: A free local video upscaler and interpolator that wraps models such as Real-ESRGAN and RIFE in a simple app, often used as a Topaz-style alternative.
  tags:
  - open-source
  - upscale
  verified: '2026-12-02'
- name: Real-ESRGAN
  url: https://github.com/xinntao/Real-ESRGAN
  category: Edit, upscale & cutout
  badge: open source upscaler
  description: The standard open upscaler for frames and stills. Free to run locally; often the last step after you export a generated clip.
  tags:
  - open-source
  - upscale
  verified: '2026-12-02'
- name: SwinIR
  url: https://github.com/JingyunLiang/SwinIR
  category: Edit, upscale & cutout
  badge: open source restoration
  description: An open image restoration and super-resolution model you can run on individual frames.
  tags:
  - open-source
  - upscale
  verified: '2026-12-02'
- name: Upscayl
  url: https://github.com/upscayl/upscayl
  category: Edit, upscale & cutout
  badge: free desktop upscaler
  description: A free, open desktop upscaler for Linux, macOS and Windows, with a simple UI. It is aimed at stills; use it on exported frames or posters.
  tags:
  - free app
  - upscale
  verified: '2026-12-02'
  source: https://upscayl.org/
- name: Practical-RIFE
  url: https://github.com/hzwer/Practical-RIFE
  category: Edit, upscale & cutout
  badge: open source interpolation
  description: A practical open build of RIFE for inserting in-between frames, so a 12 or 16 fps generation can play more smoothly.
  tags:
  - open-source
  - interpolation
  verified: '2026-12-02'
- name: RIFE (ECCV 2022)
  url: https://github.com/hzwer/ECCV2022-RIFE
  category: Edit, upscale & cutout
  badge: open source interpolation
  description: The original official RIFE research repo for real-time video frame interpolation. Free to run locally.
  tags:
  - open-source
  - interpolation
  verified: '2026-12-02'
- name: rife-ncnn-vulkan
  url: https://github.com/nihui/rife-ncnn-vulkan
  category: Edit, upscale & cutout
  badge: Vulkan · no CUDA needed
  description: A portable ncnn/Vulkan build of RIFE that can interpolate video on many GPUs (and some iGPUs) without a full CUDA stack.
  tags:
  - open-source
  - interpolation
  verified: '2026-12-02'
- name: FILM
  url: https://github.com/google-research/frame-interpolation
  category: Edit, upscale & cutout
  badge: open source · Google Research
  description: Google Research's FILM (Frame Interpolation for Large Motion), an open interpolator that is especially strong on big movements between frames.
  tags:
  - open-source
  - interpolation
  verified: '2026-12-02'
- name: CodeFormer
  url: https://github.com/sczhou/CodeFormer
  category: Edit, upscale & cutout
  badge: open source face restore
  description: An open face-restoration model, useful when generated faces in a clip or keyframe look melted.
  tags:
  - open-source
  verified: '2026-12-02'
- name: GFPGAN
  url: https://github.com/TencentARC/GFPGAN
  category: Edit, upscale & cutout
  badge: open source face restore
  description: Tencent ARC's open GFPGAN face restorer, another standard local tool for cleaning faces in stills and frames.
  tags:
  - open-source
  verified: '2026-12-02'
- name: BiRefNet
  url: https://huggingface.co/ZhengPeng7/BiRefNet
  category: Edit, upscale & cutout
  badge: MIT · background removal
  description: Official BiRefNet high-quality background-removal weights, MIT-licensed, for cutting a subject out of a keyframe or frame.
  tags:
  - open-weight
  - cutout
  verified: '2026-12-02'
- name: RMBG 2.0
  url: https://huggingface.co/briaai/RMBG-2.0
  category: Edit, upscale & cutout
  badge: BRIA licence · cutout
  description: BRIA's official RMBG 2.0 background-removal model. Free to download after you follow the BRIA RMBG 2.0 licence on the card.
  tags:
  - open-weight
  - cutout
  verified: '2026-12-02'
- name: SAM 2
  url: https://huggingface.co/facebook/sam2-hiera-large
  category: Edit, upscale & cutout
  badge: Apache 2.0 · segmentation
  description: Meta's SAM 2 (Hiera Large) for segmenting objects in images and video frames, Apache 2.0.
  tags:
  - open-weight
  - segmentation
  verified: '2026-12-02'
- name: Depth Anything V2
  url: https://huggingface.co/depth-anything/Depth-Anything-V2-Large
  category: Edit, upscale & cutout
  badge: open weights · depth
  description: Depth Anything V2 Large, a standard open depth model for ControlNet-style stills and video control.
  tags:
  - open-weight
  - ControlNet
  verified: '2026-12-02'
- name: ControlNet
  url: https://github.com/lllyasviel/ControlNet
  category: Edit, upscale & cutout
  badge: open source
  description: 'The original ControlNet repo: add edges, depth, pose and more as conditions when you generate stills for a video pipeline.'
  tags:
  - open-source
  - ControlNet
  verified: '2026-12-02'
- name: ControlNet Canny SDXL
  url: https://huggingface.co/diffusers/controlnet-canny-sdxl-1.0
  category: Edit, upscale & cutout
  badge: open weights
  description: An official Diffusers ControlNet Canny model for SDXL, for edge-guided keyframes.
  tags:
  - open-weight
  - ControlNet
  verified: '2026-12-02'
- name: IP-Adapter
  url: https://huggingface.co/h94/IP-Adapter
  category: Edit, upscale & cutout
  badge: open weights
  description: The official IP-Adapter weights for locking a reference image's identity or style into a generation.
  tags:
  - open-weight
  - identity
  verified: '2026-12-02'
- name: InstantID
  url: https://github.com/instantX-research/InstantID
  category: Edit, upscale & cutout
  badge: open source identity
  description: An open identity-preserving generation method, useful when a character in your keyframes must stay the same person.
  tags:
  - open-source
  - identity
  verified: '2026-12-02'
- name: IC-Light
  url: https://github.com/lllyasviel/IC-Light
  category: Edit, upscale & cutout
  badge: open source relight
  description: lllyasviel's open IC-Light model for relighting a still, so a keyframe matches the lighting of a scene.
  tags:
  - open-source
  verified: '2026-12-02'
- name: chaiNNer
  url: https://github.com/chaiNNer-org/chaiNNer
  category: Edit, upscale & cutout
  badge: open source node editor
  description: A free local node editor for chaining upscalers, restorers and other image and video models, without a full ComfyUI video graph.
  tags:
  - local
  - open-source
  verified: '2026-12-02'
- name: DaVinci Resolve (free)
  url: https://www.blackmagicdesign.com/products/davinciresolve
  category: Edit, upscale & cutout
  badge: free full editor
  description: Blackmagic's professional editor, colour and audio suite. A free version is offered officially, with paid Studio as a separate $295 product.
  tags:
  - editor
  - free app
  verified: '2026-12-02'
- name: Kdenlive
  url: https://kdenlive.org/
  category: Edit, upscale & cutout
  badge: free · GPL
  description: A free, open-source video editor (KDE) for cutting, titling and mixing clips you generated elsewhere. Windows, macOS and Linux.
  tags:
  - editor
  - open-source
  verified: '2026-12-02'
- name: Shotcut
  url: https://shotcut.org/
  category: Edit, upscale & cutout
  badge: free · GPL
  description: A free, open-source, cross-platform video editor. No subscription; use it as a simple timeline for AI clips.
  tags:
  - editor
  - open-source
  verified: '2026-12-02'
- name: OpenShot
  url: https://www.openshot.org/
  category: Edit, upscale & cutout
  badge: free · GPL
  description: Another free, open-source video editor with a gentle learning curve, for assembling generated clips, titles and audio.
  tags:
  - editor
  - open-source
  verified: '2026-12-02'
- name: Hunyuan3D 2
  url: https://huggingface.co/tencent/Hunyuan3D-2
  category: Edit, upscale & cutout
  badge: Hunyuan community licence
  description: 'Official Tencent Hunyuan3D 2 weights for generating 3D assets locally, listed in the ComfyUI open-weights catalog. Community licence: read the card.'
  tags:
  - open-weight
  - 3D
  verified: '2026-12-02'
- name: Hunyuan3D 2.1
  url: https://huggingface.co/tencent/Hunyuan3D-2.1
  category: Edit, upscale & cutout
  badge: Hunyuan community licence
  description: The later official Hunyuan3D 2.1 release, with weights on Hugging Face. Same community-licence rules as 2.0.
  tags:
  - open-weight
  - 3D
  verified: '2026-12-02'
- name: Whisper
  url: https://github.com/openai/whisper
  category: Voice, subtitles & TTS
  badge: open source ASR
  description: OpenAI's open Whisper speech-to-text models. Run them locally to transcribe a clip and burn subtitles, with no cloud fee.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: faster-whisper
  url: https://github.com/SYSTRAN/faster-whisper
  category: Voice, subtitles & TTS
  badge: faster local Whisper
  description: A much faster reimplementation of Whisper (CTranslate2) for local transcription, widely used in subtitle pipelines.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: WhisperX
  url: https://github.com/m-bain/whisperX
  category: Voice, subtitles & TTS
  badge: aligned subtitles
  description: WhisperX adds forced alignment and speaker labels on top of Whisper, so your subtitles land on the right words and people.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: stable-ts
  url: https://github.com/jianfch/stable-ts
  category: Voice, subtitles & TTS
  badge: stable timestamps
  description: An open tool for more stable Whisper timestamps, which cuts down on jittery subtitles.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: WhisperTimestamped
  url: https://github.com/linto-ai/whisper-timestamped
  category: Voice, subtitles & TTS
  badge: open source
  description: Another open Whisper wrapper focused on accurate word-level timestamps for subtitles.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: pyVideoTrans
  url: https://github.com/jianchang512/pyvideotrans
  category: Voice, subtitles & TTS
  badge: open source suite
  description: A free local suite that ties together speech recognition, translation, TTS and subtitles for video, with a desktop UI.
  tags:
  - open-source
  - subtitles
  - TTS
  verified: '2026-12-02'
- name: Subs AI
  url: https://github.com/absadiki/subsai
  category: Voice, subtitles & TTS
  badge: open source subtitles
  description: A simple open tool and UI for generating subtitles from video with Whisper and related models.
  tags:
  - open-source
  - subtitles
  verified: '2026-12-02'
- name: Kokoro
  url: https://github.com/hexgrad/kokoro
  category: Voice, subtitles & TTS
  badge: open source TTS
  description: A small, fast open text-to-speech model (Kokoro-82M weights are on Hugging Face). Useful for voice-over on clips you generated locally.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
  source: https://huggingface.co/hexgrad/Kokoro-82M
- name: F5-TTS
  url: https://github.com/SWivid/F5-TTS
  category: Voice, subtitles & TTS
  badge: open source TTS
  description: An open flow-matching TTS model you can run locally, including voice cloning from a short reference (check the licence and consent rules).
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: Chatterbox
  url: https://github.com/resemble-ai/chatterbox
  category: Voice, subtitles & TTS
  badge: open source · Resemble
  description: Resemble AI's official open Chatterbox TTS repo, for local spoken lines under a generated clip.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: XTTS v2
  url: https://huggingface.co/coqui/XTTS-v2
  category: Voice, subtitles & TTS
  badge: open weights · Coqui
  description: Coqui's widely used multilingual XTTS v2 weights for local text-to-speech and voice cloning. Follow the licence on the card, and only clone voices you have the right to use.
  tags:
  - open-weight
  - TTS
  verified: '2026-12-02'
- name: Coqui TTS
  url: https://github.com/coqui-ai/TTS
  category: Voice, subtitles & TTS
  badge: open source toolkit
  description: The Coqui TTS toolkit (the project behind XTTS and many other local voices). Install it to run those models on your own machine.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: OpenVoice
  url: https://github.com/myshell-ai/OpenVoice
  category: Voice, subtitles & TTS
  badge: open source · MyShell
  description: MyShell's OpenVoice, an open instant voice-cloning model for local use, with the same consent caveats as any cloner.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: GPT-SoVITS
  url: https://github.com/RVC-Boss/GPT-SoVITS
  category: Voice, subtitles & TTS
  badge: open source
  description: A popular open voice-cloning and TTS project, often used for character voices on animated clips.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: Fish Speech
  url: https://github.com/fishaudio/fish-speech
  category: Voice, subtitles & TTS
  badge: open source TTS
  description: Fish Audio's open Fish Speech TTS and voice-cloning stack, run locally.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: ChatTTS
  url: https://github.com/2noise/ChatTTS
  category: Voice, subtitles & TTS
  badge: open source TTS
  description: An open conversational TTS model, aimed at natural spoken lines rather than formal narration.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: IndexTTS
  url: https://github.com/index-tts/index-tts
  category: Voice, subtitles & TTS
  badge: open source TTS
  description: An official open IndexTTS repository for local text-to-speech. Check the repo licence before commercial use.
  tags:
  - open-source
  - TTS
  verified: '2026-12-02'
- name: Suno
  url: https://suno.com/pricing
  category: Music & sound
  badge: 50 song credits a day
  description: A $0, free-forever plan with 50 song credits a day on the free v6-mini model. Commercial rights are not included; those start on paid plans.
  tags:
  - cloud
  - music
  verified: '2026-12-02'
- name: ACE-Step
  url: https://github.com/ACE-Music/ACE-Step
  category: Music & sound
  badge: open source music
  description: An open music-generation model (ACE-Step) you can run locally. Official weights are on Hugging Face; follow the licence on the card.
  tags:
  - open-source
  - music
  verified: '2026-12-02'
  source: https://huggingface.co/ACE-Music/ACE-Step-v1-3.5B
- name: YuE
  url: https://github.com/multimodal-art-projection/YuE
  category: Music & sound
  badge: open source songs
  description: YuE is an open full-song generation model (lyrics and vocals). Official weights such as YuE-s1 are on Hugging Face; it is a heavy local job.
  tags:
  - open-source
  - music
  verified: '2026-12-02'
  source: https://huggingface.co/m-a-p/YuE-s1-7B-anneal-en-cot
- name: Stable Audio Open
  url: https://huggingface.co/stabilityai/stable-audio-open-1.0
  category: Music & sound
  badge: community licence
  description: Stability's open text-to-audio model, free to download after you accept the Stable Audio Community License. That licence is not a blank cheque for every commercial use.
  tags:
  - open-weight
  - music
  verified: '2026-12-02'
- name: stable-audio-tools
  url: https://github.com/Stability-AI/stable-audio-tools
  category: Music & sound
  badge: open source code
  description: The official Stability AI training and inference code for Stable Audio models, so you can run the open weights locally.
  tags:
  - open-source
  - music
  verified: '2026-12-02'
- name: MMAudio
  url: https://github.com/hkchengrex/MMAudio
  category: Music & sound
  badge: CC BY-NC 4.0
  description: 'An open video-to-audio model: give it a silent clip and it writes a soundtrack that follows the picture. Weights are CC BY-NC 4.0, so this is for non-commercial use unless you get other permission.'
  tags:
  - open-source
  - sound
  verified: '2026-12-02'
  source: https://huggingface.co/hkchengrex/MMAudio
- name: ThinkSound
  url: https://github.com/QwenAudio/ThinkSound
  category: Music & sound
  badge: open source V2A
  description: An open video-to-audio project (official weights also on FunAudioLLM's Hugging Face card) for adding a soundtrack that follows the picture.
  tags:
  - open-source
  - sound
  verified: '2026-12-02'
  source: https://huggingface.co/FunAudioLLM/ThinkSound
- name: AudioCraft
  url: https://github.com/facebookresearch/audiocraft
  category: Music & sound
  badge: open source · Meta
  description: Meta's official AudioCraft toolkit, the home of MusicGen and AudioGen, for local music and sound-effect generation.
  tags:
  - open-source
  - music
  verified: '2026-12-02'
- name: MusicGen
  url: https://huggingface.co/facebook/musicgen-medium
  category: Music & sound
  badge: open weights
  description: Meta's MusicGen medium weights, a standard open text-to-music model you can run through AudioCraft or a ComfyUI pack. Follow the licence on the card.
  tags:
  - open-weight
  - music
  verified: '2026-12-02'
- name: AudioGen
  url: https://huggingface.co/facebook/audiogen-medium
  category: Music & sound
  badge: open weights · SFX
  description: Meta's AudioGen medium weights for text-to-sound-effects, the usual open choice for foley under a clip.
  tags:
  - open-weight
  - SFX
  verified: '2026-12-02'
- name: Riffusion
  url: https://github.com/riffusion/riffusion-hobby
  category: Music & sound
  badge: open source
  description: 'The original open Riffusion hobby repo: spectrogram-based music generation you can still run locally for loops and beds.'
  tags:
  - open-source
  - music
  verified: '2026-12-02'
- name: DiffSinger
  url: https://github.com/openvpi/DiffSinger
  category: Music & sound
  badge: open source singing
  description: An open singing-voice synthesis project, if you need a vocal line rather than a full band track.
  tags:
  - open-source
  - music
  verified: '2026-12-02'
- name: ComfyUI video tutorials
  url: https://docs.comfy.org/tutorials/video/wan/wan-video
  category: Learn
  badge: official docs
  description: Official Comfy Org documentation for running Wan and other video models in ComfyUI, including current walkthroughs.
  tags:
  - docs
  - ComfyUI
  verified: '2026-12-02'
- name: ComfyUI docs
  url: https://docs.comfy.org/
  category: Learn
  badge: official docs
  description: 'The official ComfyUI documentation: install, first workflows, and links out to video, image and node guides.'
  tags:
  - docs
  - ComfyUI
  verified: '2026-12-02'
- name: Diffusers text-to-video
  url: https://huggingface.co/docs/diffusers/en/using-diffusers/text-to-video
  category: Learn
  badge: official docs
  description: Hugging Face Diffusers official guide to text-to-video pipelines, with copyable Python for many of the open models on this list.
  tags:
  - docs
  verified: '2026-12-02'
- name: Diffusers documentation
  url: https://huggingface.co/docs/diffusers/index
  category: Learn
  badge: official docs
  description: 'The root Diffusers docs: installation, pipelines, and how to load official video and image weights in Python.'
  tags:
  - docs
  verified: '2026-12-02'
- name: Open-Sora (code)
  url: https://github.com/hpcaitech/Open-Sora
  category: Learn
  badge: open source project
  description: 'HPC-AI''s official Open-Sora repository: the training and inference code that accompanies the Open-Sora v2 weights.'
  tags:
  - open-source
  - docs
  verified: '2026-12-02'
- name: Open-Sora-Plan (code)
  url: https://github.com/PKU-YuanGroup/Open-Sora-Plan
  category: Learn
  badge: open source project
  description: The official Open-Sora-Plan code from PKU-Yuan Group, if you want to run or study that stack rather than only download weights.
  tags:
  - open-source
  - docs
  verified: '2026-12-02'
- name: EasyAnimate
  url: https://github.com/aigc-apps/EasyAnimate
  category: Learn
  badge: open source project
  description: Alibaba's official EasyAnimate repository, an open video-generation project with its own models and ComfyUI-friendly workflows.
  tags:
  - open-source
  verified: '2026-12-02'
- name: VACE (code)
  url: https://github.com/ali-vilab/VACE
  category: Learn
  badge: open source project
  description: Alibaba VILAB's official VACE repository (Video All-in-one Creation and Editing), the project behind the Wan VACE weights.
  tags:
  - open-source
  - Wan
  verified: '2026-12-02'
- name: How to use FreeAiVideo
  url: https://free-ai-video.vercel.app/how-to-use/
  category: Learn
  badge: free guide
  description: 'The FreeAiVideo site''s own how-to: how the local tools in that directory fit together, written for people starting from scratch.'
  tags:
  - docs
  - guide
  verified: '2026-12-02'
---

## How we picked

The starting point was the [FreeAiVideo](https://free-ai-video.vercel.app/tools/) catalogue of free local image and video tools (the site's own count is 98; the public bundle we read listed 92). We included those local apps, open video models, keyframe image models and helpers that still resolve, then added official model variants (Wan VACE and Fun, SkyReels V2, Hunyuan I2V and Avatar, and others), ComfyUI nodes, LoRA trainers, free cloud plans we could confirm, lip-sync and talking-head repos, editors, speech and music models, and official docs. Descriptions are ours. If a free-tier number was not on the official page, we left the number out rather than guess. Every link was opened on 2 Dec 2026.

## What "free" means here

- **Cloud tools** give you a free plan or daily credits. Limits, watermarks and commercial rights differ, and they change. The badge is the one fact we could verify today.
- **Open models** are free to download. You run them on your own computer, so the cost is electricity and a GPU. Several use a community or dev licence rather than Apache 2.0: read the card before any commercial work.
- Nothing here needs a paid subscription to try. Some free plans still ask you to create an account.

## FAQ

### Can I really make AI video at $0?
Yes, with limits. Google Flow gives 50 credits a day (five Veo 3.1 Lite clips at today's 10-credit price). Krea gives 100 compute units a day. Hailuo offers three unlimited days to new users. Dreamina and Vidu confirm free daily or signup credits but do not publish the amount. Open models on Hugging Face cost nothing to download if you have the hardware.

### What is the best free AI video generator if I have no GPU?
Google Flow, if it is available in your region: a daily credit refresh and no hardware to buy. Krea's 100 daily units and Hailuo's welcome period are the next places to try. Official Hugging Face Spaces for Wan, LTX-2 and LivePortrait work in the browser but sit in a public queue.

### What can I run on a single RTX 4090?
Wan 2.2 TI2V 5B is the one the official card calls out for a 4090, at 720p and 24 fps. HunyuanVideo 1.5's card also quotes a 4090 timing. Larger 14B MoE models and MiniMax H3 need more memory or a quantized workflow (ComfyUI-GGUF, WanGP).

### Are the open models really unrestricted?
No. Apache 2.0 models (many Wan builds, CogVideoX-2B, Mochi 1, Open-Sora v2, SkyReels V1, SeedVR2, FLUX.1 schnell, SAM 2) are the most permissive. LTX, Hunyuan, MiniMax H3, Stability and FLUX [dev] cards use community or dev licences. MMAudio is CC BY-NC 4.0 (non-commercial). Always read the card.

### Will my video have a watermark?
It depends. Pika's free plan says no watermark, but no commercial licence. HeyGen's free plan is watermarked. Hailuo's paid plans advertise watermark-free downloads, which implies free downloads may be marked. Local open models add none of their own.

### Is this every free AI video tool?
No. It is a hand-checked list of 209 items, larger than the 98-count catalogue we started from, but not a complete index of every space, fork or paid trial on the internet. We skipped tools whose official pages did not load, or did not state any free offer we could describe honestly.
