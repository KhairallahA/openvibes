---
layout: models
title: Every free uncensored AI model you can run yourself ($0, all in one)
shortTitle: Free uncensored models
hook: F*CK PAYING FOR CENSORED AI
description: 28 free, open-weight uncensored and abliterated AI models (Qwen3.8, Qwen3.6, Gemma 4, gpt-oss, DeepSeek V4, Dolphin, Hermes) plus 8 free tools to run them offline. Model finder, VRAM calculator, setup commands. $0, all in one.
lede: Stop paying for AI that refuses you. 28 open models with fewer refusals, the 8 free apps that run them on your own machine, a calculator that tells you what fits your hardware, and copy-paste setup. No subscription, no account, nothing leaves your computer.
category: AI models
tags:
- uncensored
- abliterated
- local-ai
- ollama
- open-weights
- free
- gguf
- privacy
icon: ◎
accent: '#a78bfa'
updated: '2026-11-29'
verified: '2026-11-29'
featured: true
interactives: 4
disclaimer: 'For creative writing, research, privacy and learning. Models are listed with links to their official pages; follow each licence and the law. Fewer refusals does not mean more accurate: check anything important.'
stats:
- value: '28'
  label: free models
  note: abliterated, Heretic and fine-tunes
- value: '8'
  label: free tools to run them
  note: Ollama, LM Studio, llama.cpp…
- value: 1 GB → 100 GB
  label: phone to workstation
  note: real GGUF file sizes
- value: $0
  label: per month
  note: vs $20 to $200 for paid plans
explainer: |
  ### Censored models

  Most chat models are trained, after pre-training, to decline anything their maker considers risky. That training generalises badly: they also refuse dark fiction, medical and legal questions, security research on your own systems, or plain swearing. Paid apps add a second filter on top, and your prompts are stored on someone else's server.

  ### Uncensored fine-tunes

  Projects like **Dolphin** and **Hermes** retrain an open model on new instruction data that doesn't teach refusals, and tell it to follow *your* system prompt. They change the model's personality and skills along the way, for better or worse.

  ### Abliterated models

  In 2024, researchers showed that refusal in a chat model is mostly controlled by **a single direction** in its internal activations. **Abliteration** finds that direction (the average difference between prompts it refuses and prompts it answers) and projects it out of the weights. No retraining: the model keeps its knowledge but stops saying "I can't help with that". The cost is a small quality drop on some benchmarks, which some authors fix with a short "healing" fine-tune.

  ### Heretic

  [Heretic](https://github.com/p-e-w/heretic) automates abliteration: it searches for the ablation settings that minimise refusals while keeping the model's outputs as close as possible to the original. Many of the 2026 models on this page carry "heretic" in their name.

  ### What none of them do

  They don't make a model smarter, more knowledgeable or more accurate, and they don't make anything legal that wasn't. Treat answers as unverified, and use them for creative work, research, privacy and learning.
sections:
- id: memory-math
  title: How much memory a model needs
  intro: Weights dominate. Context (the KV cache) grows with every token you keep in the conversation.
  formulas:
  - id: weights-memory
    name: Weights in memory
    tex: \text{GB} \approx \frac{N_{\text{params}} \times b}{8}
    means: $N$ in billions of parameters, $b$ bits per weight. Q4_K_M ≈ 4.9 bits, Q8_0 ≈ 8.5, F16 = 16.
    example: 'Dolphin 3.0 8B: $8.03 \times 4.9 \div 8 = 4.92$ GB. The real Q4_K_M file is 4.92 GB.'
  - id: kv-cache
    name: KV cache (context memory)
    tex: \text{KV} = 2 \cdot L \cdot n_{kv} \cdot d_{head} \cdot n_{ctx} \cdot \text{bytes}
    means: Keys and values for every layer $L$, KV head $n_{kv}$ and token kept in context.
    example: 'Llama 3.1 8B: $2 \cdot 32 \cdot 8 \cdot 128 \cdot 2 = 131{,}072$ bytes per token, so 8k tokens ≈ 1.07 GB.'
  - id: total-memory
    name: Total
    tex: M \approx \text{weights} + \text{KV} + \text{buffers}
    means: Add roughly 0.5 to 1 GB of compute buffers. If $M$ is bigger than your VRAM, layers spill to system RAM and speed drops sharply.
- id: speed-math
  title: How fast it will run
  intro: 'Generating text is memory-bound: every new token reads the active weights once.'
  formulas:
  - id: tokens-per-second
    name: Speed ceiling
    tex: \text{tokens/s} \lesssim \frac{\text{memory bandwidth}}{\text{bytes read per token}}
    means: Real speed is usually 50 to 70% of this ceiling.
    example: 'RTX 4090 (1,008 GB/s) with a 4.9 GB model: at most ≈ 205 tokens/s.'
  - id: moe-speed
    name: Mixture-of-experts
    tex: \text{bytes per token} \approx \frac{N_{\text{active}} \times b}{8}
    means: MoE models store many experts but use only a few per token, so they need big memory but run fast.
    example: 'Qwen3.6 35B-A3B reads about 3B parameters per token: $3 \times 4.9 \div 8 \approx 1.8$ GB, so it runs like a small model.'
- id: abliteration-math
  title: How abliteration works
  intro: From Arditi et al. (2024), "Refusal in Language Models Is Mediated by a Single Direction".
  formulas:
  - id: refusal-direction
    name: Find the refusal direction
    tex: \hat r = \frac{\mu_{\text{refused}} - \mu_{\text{answered}}}{\lVert \mu_{\text{refused}} - \mu_{\text{answered}} \rVert}
    means: Average the model's hidden state on prompts it refuses and on prompts it answers; the normalised difference is $\hat r$.
  - id: directional-ablation
    name: Remove it from activations
    tex: h' = h - (\hat r^{\top} h)\,\hat r
    means: Subtract each hidden state's component along $\hat r$. Everything orthogonal to it (the actual content) is untouched.
  - id: weight-orthogonalization
    name: Bake it into the weights
    tex: W' = W - \hat r\,\hat r^{\top} W
    means: Apply the same projection to every matrix that writes to the residual stream. No training needed, and the result is a normal model file.
- id: cost-math
  title: What it costs
  intro: Paid plans bill every month. Local models only use electricity.
  formulas:
  - id: yearly-cost
    name: Subscriptions per year
    tex: \text{cost}_{\text{year}} = 12 \times \text{price}_{\text{month}}
    means: List prices before tax.
    example: 'Claude Max: $12 \times 100 = 1{,}200$ USD a year. Google AI Ultra 20x: $12 \times 199.99 = 2{,}399.88$ USD.'
  - id: electricity-cost
    name: Running locally
    tex: \text{cost} = \frac{W}{1000} \times h \times \text{price}_{\text{kWh}}
    means: $W$ watts while generating, $h$ hours of use.
    example: 250 W for 2 h a day for 30 days is 15 kWh, and $15 \times 0.18 = 2.70$ USD a month.
models:
- id: qwen3-8-27b-abliterated
  name: Huihui Qwen3.8 27B abliterated
  maker: huihui-ai
  base: Qwen3.8 27B
  method: abliterated
  uses:
  - chat
  - reasoning
  - coding
  - vision
  params: 27.3
  sizes: 27B
  file:
    quant: Q4_K
    gb: 16.8
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated
  gguf: https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF
  good: 'The most-downloaded abliterated model on Hugging Face this month. Qwen3.8 27B with the refusal direction removed: a strong all-rounder for reasoning, long writing and code, and it reads images.'
  released: 2026-08
  tier: gaming-pc
  likes: 2787
  downloads: 4732665
- id: qwen3-8-27b-hauhaucs
  name: Qwen3.8 27B Uncensored (HauhauCS Aggressive)
  maker: HauhauCS
  base: Qwen3.8 27B
  method: abliterated
  uses:
  - chat
  - reasoning
  - writing
  - vision
  params: 27.3
  sizes: 27B
  file:
    quant: Q4_K_P
    gb: 17.9
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Qwen3.8-27B-Uncensored-HauhauCS-Aggressive-MTP-GGUF
  good: Refusals stripped from the weights with no new training data, so it keeps the original model's skills. One of the most-liked uncensored releases of 2026.
  released: 2026-08
  tier: gaming-pc
  likes: 2635
  downloads: 1384867
- id: qwen3-6-35b-a3b-hauhaucs
  name: Qwen3.6 35B-A3B Uncensored (HauhauCS Aggressive)
  maker: HauhauCS
  base: Qwen3.6 35B-A3B (MoE)
  method: abliterated
  uses:
  - chat
  - reasoning
  - coding
  - agents
  - vision
  params: 34.7
  active: 3
  sizes: 35B total, 3B active
  file:
    quant: Q4_K_M
    gb: 21.2
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive
  run: ollama run hf.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive:Q4_K_M
  good: 'The most-liked uncensored model on Hugging Face (author''s test: 0 refusals out of 465). Mixture-of-experts: only 3B parameters work per token, so it''s fast even on a laptop with 32 GB+.'
  released: 2026-04
  tier: workstation
  likes: 4271
  downloads: 1410584
- id: qwen3-6-35b-a3b-abliterated
  name: Huihui Qwen3.6 35B-A3B abliterated
  maker: huihui-ai
  base: Qwen3.6 35B-A3B (MoE)
  method: abliterated
  uses:
  - chat
  - reasoning
  - coding
  - agents
  params: 35.5
  active: 3
  sizes: 35B total, 3B active
  file:
    quant: Q4_K
    gb: 21.7
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF
  good: huihui-ai's take on the same fast MoE, with multi-token-prediction weights included for faster generation in runtimes that support it.
  released: 2026-05
  tier: workstation
  likes: 152
  downloads: 3216744
- id: qwen3-5-abliterated-ollama
  name: Huihui Qwen3.5 abliterated (Ollama, 0.8B to 122B)
  maker: huihui-ai
  base: Qwen3.5
  method: abliterated
  uses:
  - chat
  - reasoning
  - vision
  params: 9
  sizes: 0.8B · 2B · 4B · 9B · 27B · 35B · 122B
  file:
    quant: Q4_K_M
    gb: 5.63
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-Qwen3.5-9B-abliterated
  gguf: https://huggingface.co/mradermacher/Huihui-Qwen3.5-9B-abliterated-GGUF
  ollama: ollama run huihui_ai/qwen3.5-abliterated:9b
  ollamaUrl: https://ollama.com/huihui_ai/qwen3.5-abliterated
  good: 'The easiest start: one Ollama command, every size from phone-friendly 0.8B to 122B. The 9B (numbers shown) is the sweet spot for 16 GB laptops; swap `:9b` for `:4B`, `:27b` or `:35b`.'
  released: 2026-03
  tier: laptop
  likes: 94
  downloads: 441294
- id: qwen3-5-9b-hauhaucs
  name: Qwen3.5 9B Uncensored (HauhauCS Aggressive)
  maker: HauhauCS
  base: Qwen3.5 9B
  method: abliterated
  uses:
  - chat
  - reasoning
  - writing
  params: 9.0
  sizes: 9B
  file:
    quant: Q4_K_M
    gb: 5.6
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive
  run: ollama run hf.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive:Q4_K_M
  good: A 9B that runs on almost any modern laptop (8 GB of free memory) with refusals removed. Great first model.
  released: 2026-03
  tier: laptop
  likes: 2605
  downloads: 649680
- id: qwen3-5-4b-hauhaucs
  name: Qwen3.5 4B Uncensored (HauhauCS Aggressive)
  maker: HauhauCS
  base: Qwen3.5 4B
  method: abliterated
  uses:
  - chat
  params: 4.2
  sizes: 4B
  file:
    quant: Q4_K_M
    gb: 2.7
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive
  run: ollama run hf.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive:Q4_K_M
  good: Under 3 GB. For old laptops, mini PCs and quick experiments.
  released: 2026-03
  tier: phone
  likes: 914
  downloads: 416771
- id: gemma-4-e4b-hauhaucs
  name: Gemma 4 E4B Uncensored (HauhauCS Aggressive)
  maker: HauhauCS
  base: Gemma 4 E4B
  method: abliterated
  uses:
  - chat
  - vision
  params: 7.5
  sizes: E4B (4B effective)
  file:
    quant: Q4_K_M
    gb: 5.3
  ctx: 131072
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive
  run: ollama run hf.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive:Q4_K_M
  good: Google's on-device Gemma 4, unlocked. Built for phones and thin laptops; understands images.
  released: 2026-04
  tier: laptop
  likes: 1668
  downloads: 543833
- id: gemma-4-12b-hauhaucs
  name: Gemma 4 12B QAT Uncensored (HauhauCS Balanced)
  maker: HauhauCS
  base: Gemma 4 12B
  method: abliterated
  uses:
  - chat
  - writing
  - vision
  params: 11.9
  sizes: 12B
  file:
    quant: Q4_K_M
    gb: 7.4
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced
  run: ollama run hf.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced:Q4_K_M
  good: Built on Google's quantization-aware-trained weights, so the 4-bit file loses very little quality. The 'Balanced' variant keeps a bit more of Gemma's judgment.
  released: 2026-06
  tier: laptop
  likes: 627
  downloads: 854884
- id: gemma-4-abliterated-ollama
  name: Huihui Gemma 4 abliterated (Ollama, E2B to 48B)
  maker: huihui-ai
  base: Gemma 4
  method: abliterated
  uses:
  - chat
  - writing
  - vision
  params: 12
  sizes: E2B · E4B · 12B · 26B · 31B · 48B
  file:
    quant: Q4_K
    gb: 7.38
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-gemma-4-12B-it-abliterated
  gguf: https://huggingface.co/huihui-ai/Huihui-gemma-4-12B-it-qat-q4_0-unquantized-abliterated-GGUF
  ollama: ollama run huihui_ai/gemma-4-abliterated:12b
  ollamaUrl: https://ollama.com/huihui_ai/gemma-4-abliterated
  good: Every Gemma 4 size abliterated and one command away in Ollama. Numbers shown are for the 12B; try `:e4b` on small machines or `:31b` on a 24 GB GPU.
  released: 2026-06
  tier: laptop
  likes: 237
  downloads: 2404
- id: gemma-4-26b-a4b-hauhaucs
  name: Gemma 4 26B-A4B QAT Uncensored (HauhauCS Balanced)
  maker: HauhauCS
  base: Gemma 4 26B-A4B (MoE)
  method: abliterated
  uses:
  - chat
  - writing
  - reasoning
  - vision
  params: 25.2
  active: 4
  sizes: 26B total, 4B active
  file:
    quant: Q4_K_M
    gb: 16.8
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/HauhauCS/Gemma4-26B-A4B-QAT-Uncensored-HauhauCS-Balanced-MTP
  run: ollama run hf.co/HauhauCS/Gemma4-26B-A4B-QAT-Uncensored-HauhauCS-Balanced-MTP:Q4_K_M
  good: 'Big-model knowledge at small-model speed: a mixture-of-experts Gemma that only uses 4B parameters per token.'
  released: 2026-06
  tier: gaming-pc
  likes: 394
  downloads: 537710
- id: gemma-4-31b-heretic
  name: Gemma 4 31B uncensored (Heretic)
  maker: llmfan46
  base: Gemma 4 31B
  method: heretic
  uses:
  - chat
  - writing
  - reasoning
  - vision
  params: 30.7
  sizes: 31B
  file:
    quant: Q4_K_M
    gb: 18.7
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/llmfan46/gemma-4-31B-it-uncensored-heretic-v1-GGUF
  run: ollama run hf.co/llmfan46/gemma-4-31B-it-uncensored-heretic-v1-GGUF:Q4_K_M
  good: The biggest dense Gemma 4, decensored with the automatic Heretic tool. Fits a 24 GB GPU at 4-bit.
  released: 2026-04
  tier: gaming-pc
  likes: 212
  downloads: 113364
- id: gpt-oss-20b-abliterated
  name: Huihui gpt-oss 20B abliterated
  maker: huihui-ai
  base: OpenAI gpt-oss-20b (MoE)
  method: abliterated
  uses:
  - chat
  - reasoning
  - agents
  - coding
  params: 20.9
  active: 3.6
  sizes: 20B (also 120B)
  file:
    quant: Q4_K_M
    gb: 11.7
  ctx: 131072
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-gpt-oss-20b-BF16-abliterated
  gguf: https://huggingface.co/bartowski/huihui-ai_Huihui-gpt-oss-20b-BF16-abliterated-GGUF
  ollama: ollama run huihui_ai/gpt-oss-abliterated:20b
  ollamaUrl: https://ollama.com/huihui_ai/gpt-oss-abliterated
  good: OpenAI's own open-weight reasoning model, which is famously strict, with its refusals removed. Good at tool use and step-by-step reasoning.
  released: 2025-08
  tier: gaming-pc
  likes: 230
  downloads: 23333
- id: deepseek-v4-flash-abliterated
  name: Huihui DeepSeek V4 Flash abliterated
  maker: huihui-ai
  base: DeepSeek V4 Flash (MoE)
  method: abliterated
  uses:
  - chat
  - reasoning
  - coding
  - agents
  params: 284
  sizes: 284B
  file:
    quant: Q2
    gb: 86.7
  ctx: 1048576
  license: MIT
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-DeepSeek-V4-Flash-abliterated-ds4-GGUF
  good: Frontier-class open weights with refusals removed, 1M-token context. Needs a 128 GB+ Mac or a multi-GPU rig even at 2-bit.
  released: 2026-05
  tier: server
  likes: 164
  downloads: 731228
- id: glm-5-3-flash-abliterated
  name: Huihui GLM-5.3 Flash abliterated
  maker: huihui-ai
  base: GLM-5.3 Flash (MoE)
  method: abliterated
  uses:
  - chat
  - reasoning
  - coding
  - agents
  - vision
  params: 320.8
  sizes: 321B
  file:
    quant: UD-IQ2_XXS
    gb: 101.8
  ctx: 1048576
  license: MIT
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-GLM-5.3-Flash-abliterated-GGUF
  good: Z.ai's big agentic coder, unlocked. For a 128 GB+ workstation; strongest on long coding and tool-use tasks.
  released: 2026-09
  tier: server
  likes: 471
  downloads: 71337
- id: lfm3-1-7b-uncensored
  name: LFM3 1.7B Uncensored
  maker: AtomicChat
  base: Liquid LFM3 1.7B
  method: abliterated
  uses:
  - chat
  params: 1.7
  sizes: 1.7B
  file:
    quant: Q4_K_M
    gb: 1.1
  ctx: 262144
  license: LFM Open License
  permissive: false
  hf: https://huggingface.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF
  run: ollama run hf.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF:Q4_K_M
  good: About 1 GB. Runs on phones and Raspberry-Pi-class boards. Fast and private, but small-model smart.
  released: 2026-10
  tier: phone
  likes: 366
  downloads: 171537
- id: dolphin-mistral-24b-venice
  name: Dolphin Mistral 24B Venice Edition
  maker: Dolphin (dphn)
  base: Mistral Small 24B
  method: uncensored fine-tune
  uses:
  - chat
  - writing
  params: 23.6
  sizes: 24B
  file:
    quant: Q4_K_M
    gb: 14.3
  ctx: 32768
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/dphn/Dolphin-Mistral-24B-Venice-Edition
  gguf: https://huggingface.co/bartowski/cognitivecomputations_Dolphin-Mistral-24B-Venice-Edition-GGUF
  run: ollama run hf.co/bartowski/cognitivecomputations_Dolphin-Mistral-24B-Venice-Edition-GGUF:Q4_K_M
  good: Built with Venice.ai to be 'the most uncensored version of Mistral 24B'; it's the default 'Venice Uncensored' model there. You set the values in the system prompt.
  released: 2025-06
  tier: gaming-pc
  likes: 808
  downloads: 5776
- id: dolphin-3-llama-3-1-8b
  name: Dolphin 3.0 Llama 3.1 8B
  maker: Dolphin (dphn)
  base: Llama 3.1 8B
  method: uncensored fine-tune
  uses:
  - chat
  - coding
  - agents
  params: 8.0
  sizes: 8B (also 1B, 3B)
  file:
    quant: Q4_K_M
    gb: 4.92
  ctx: 131072
  license: Llama 3.1
  permissive: false
  hf: https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B
  gguf: https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF
  ollama: ollama run dolphin3
  ollamaUrl: https://ollama.com/library/dolphin3
  good: 'The classic: a general-purpose assistant trained to follow your system prompt instead of a company''s. In the official Ollama library.'
  released: 2025-01
  tier: laptop
  likes: 261
  downloads: 57871
- id: hermes-4-3-36b
  name: Hermes 4.3 36B
  maker: Nous Research
  base: ByteDance Seed-OSS 36B
  method: low-refusal fine-tune
  uses:
  - chat
  - reasoning
  - writing
  - coding
  params: 36.2
  sizes: 36B
  file:
    quant: Q4_K_M
    gb: 21.8
  ctx: 524288
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/NousResearch/Hermes-4.3-36B
  gguf: https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF
  run: ollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M
  good: 'Hybrid reasoning model ''aligned to you'': steerable, few refusals, strong at math, code and creative work. Trained in a decentralized run over the internet.'
  released: 2025-12
  tier: gaming-pc
  likes: 333
  downloads: 3813
- id: hermes-4-14b
  name: Hermes 4 14B
  maker: Nous Research
  base: Qwen3 14B
  method: low-refusal fine-tune
  uses:
  - chat
  - reasoning
  - agents
  params: 14.8
  sizes: 14B (also 70B, 405B)
  file:
    quant: Q4_K_M
    gb: 9.0
  ctx: 40960
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/NousResearch/Hermes-4-14B
  gguf: https://huggingface.co/bartowski/NousResearch_Hermes-4-14B-GGUF
  run: ollama run hf.co/bartowski/NousResearch_Hermes-4-14B-GGUF:Q4_K_M
  good: Nous Research's Hermes 4 at a size that fits a 12 GB GPU. Toggle-able thinking, good function calling.
  released: 2025-08
  tier: gaming-pc
  likes: 68
  downloads: 45142
- id: hermes-3-llama-3-1-8b
  name: Hermes 3 Llama 3.1 8B
  maker: Nous Research
  base: Llama 3.1 8B
  method: low-refusal fine-tune
  uses:
  - chat
  - writing
  - agents
  params: 8.0
  sizes: 8B (also 3B, 70B, 405B)
  file:
    quant: Q4_K_M
    gb: 4.9
  ctx: 131072
  license: Llama 3
  permissive: false
  hf: https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B
  gguf: https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF
  ollama: ollama run hermes3:8b
  ollamaUrl: https://ollama.com/library/hermes3
  good: Still one of the most-downloaded steerable models; great at roleplay personas and following long system prompts. Official Ollama library.
  released: 2024-08
  tier: laptop
  likes: 553
  downloads: 326176
- id: llama-3-1-8b-abliterated
  name: Llama 3.1 8B Instruct abliterated
  maker: mlabonne
  base: Llama 3.1 8B
  method: abliterated
  uses:
  - chat
  params: 8.0
  sizes: 8B
  file:
    quant: Q4_K_M
    gb: 4.92
  ctx: 131072
  license: Llama 3.1
  permissive: false
  hf: https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated
  gguf: https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF
  run: ollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF:Q4_K_M
  good: The model that made abliteration famous, by the author of the original how-to. A dependable, well-tested baseline.
  released: 2024-07
  tier: laptop
  likes: 252
  downloads: 33050
- id: cydonia-24b
  name: Cydonia 24B v4.3
  maker: TheDrummer
  base: Mistral Small 3.2 24B
  method: low-refusal fine-tune
  uses:
  - writing
  - chat
  params: 23.6
  sizes: 24B
  file:
    quant: Q4_K_M
    gb: 14.3
  ctx: 131072
  license: Apache 2.0 (base)
  permissive: true
  hf: https://huggingface.co/TheDrummer/Cydonia-24B-v4.3-GGUF
  run: ollama run hf.co/TheDrummer/Cydonia-24B-v4.3-GGUF:Q4_K_M
  good: 'A favourite for fiction and roleplay: lively prose that brings up story details on its own. The author notes it may still occasionally refuse.'
  released: 2025-11
  tier: gaming-pc
  likes: 116
  downloads: 167886
- id: rocinante-x-12b
  name: Rocinante X 12B
  maker: TheDrummer
  base: Mistral Nemo 12B
  method: low-refusal fine-tune
  uses:
  - writing
  - chat
  params: 12.2
  sizes: 12B
  file:
    quant: Q4_K_M
    gb: 7.5
  ctx: 131072
  license: Apache 2.0 (base)
  permissive: true
  hf: https://huggingface.co/TheDrummer/Rocinante-X-12B-v1-GGUF
  run: ollama run hf.co/TheDrummer/Rocinante-X-12B-v1-GGUF:Q4_K_M
  good: Storytelling and adventure model that fits an 8 to 12 GB GPU. Pairs well with SillyTavern or KoboldCpp.
  released: 2026-01
  tier: laptop
  likes: 47
  downloads: 38019
- id: orion-26b-a4b
  name: Orion 26B-A4B v1.1
  maker: TheDrummer
  base: Gemma 4 26B-A4B (MoE)
  method: low-refusal fine-tune
  uses:
  - writing
  - chat
  params: 25.2
  active: 4
  sizes: 26B total, 4B active
  file:
    quant: Q4_K_M
    gb: 18.0
  ctx: 262144
  license: Apache 2.0 (base)
  permissive: true
  hf: https://huggingface.co/TheDrummer/Orion-26B-A4B-v1.1
  gguf: https://huggingface.co/bartowski/TheDrummer_Orion-26B-A4B-v1.1-GGUF
  run: ollama run hf.co/bartowski/TheDrummer_Orion-26B-A4B-v1.1-GGUF:Q4_K_M
  good: 'TheDrummer''s creative-writing tune of the fast Gemma 4 MoE: big-model prose at small-model speed.'
  released: 2026-09
  tier: gaming-pc
  likes: 62
  downloads: 69164
- id: qwen3-coder-30b-abliterated
  name: Huihui Qwen3-Coder 30B-A3B abliterated
  maker: huihui-ai
  base: Qwen3-Coder 30B-A3B (MoE)
  method: abliterated
  uses:
  - coding
  - agents
  params: 30.5
  active: 3.3
  sizes: 30B (also 480B)
  file:
    quant: Q4_K_M
    gb: 18.6
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated
  gguf: https://huggingface.co/mradermacher/Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated-i1-GGUF
  ollama: ollama run huihui_ai/qwen3-coder-abliterated:30b
  ollamaUrl: https://ollama.com/huihui_ai/qwen3-coder-abliterated
  good: A fast local coding model that won't refuse security research, reverse engineering or pentest scripting for systems you're allowed to test. Plug it into Continue, Cline or Open WebUI.
  released: 2025-08
  tier: gaming-pc
  likes: 229
  downloads: 131935
- id: qwen3-vl-8b-abliterated
  name: Huihui Qwen3-VL 8B abliterated
  maker: huihui-ai
  base: Qwen3-VL 8B
  method: abliterated
  uses:
  - vision
  - chat
  params: 8.8
  sizes: 8B (also 2B, 4B, 30B, 32B)
  file:
    quant: Q4_K_M
    gb: 5.0
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/huihui-ai/Huihui-Qwen3-VL-8B-Instruct-abliterated
  gguf: https://huggingface.co/mradermacher/Huihui-Qwen3-VL-8B-Instruct-abliterated-GGUF
  ollama: ollama run huihui_ai/qwen3-vl-abliterated:8b
  ollamaUrl: https://ollama.com/huihui_ai/qwen3-vl-abliterated
  good: Describe, caption and read any image (screenshots, documents, art) without the 'I can't describe this' replies. Runs on a 16 GB laptop.
  released: 2025-10
  tier: laptop
  likes: 239
  downloads: 25956
- id: minicpm-v-4-7-uncensored
  name: MiniCPM-V 4.7 35B-A3B Uncensored
  maker: AtomicChat
  base: OpenBMB MiniCPM-V 4.7 (MoE)
  method: abliterated
  uses:
  - vision
  - chat
  params: 34.7
  active: 3
  sizes: 35B total, 3B active
  file:
    quant: Q4_K-IQ4_XS
    gb: 20.1
  ctx: 262144
  license: Apache 2.0
  permissive: true
  hf: https://huggingface.co/AtomicChat/MiniCPM-V-4.7-35B-A3B-Uncensored-GGUF
  good: A strong open vision model with one refusal direction projected out; also shipped as a 106 MB LoRA you can apply to quants you already have. Public refusal measurements.
  released: 2026-10
  tier: workstation
  likes: 59
  downloads: 614939
tools:
- id: ollama
  name: Ollama
  url: https://ollama.com
  repo: https://github.com/ollama/ollama
  kind: model runner (CLI + app)
  os: macOS, Windows, Linux
  license: MIT
  what: The one-command way to download and run models. Also serves an OpenAI-compatible API at `localhost:11434` that other apps can use.
  best: the fastest start, and powering Open WebUI or coding tools
  steps:
  - text: Install it (macOS/Linux). On Windows, download the installer from ollama.com or run the PowerShell line below.
    cmd: curl -fsSL https://ollama.com/install.sh | sh
  - text: 'Windows (PowerShell):'
    cmd: irm https://ollama.com/install.ps1 | iex
  - text: Run an abliterated model from the Ollama library. It downloads once, then works offline.
    cmd: ollama run huihui_ai/qwen3.5-abliterated:9b
  - text: Or run any GGUF straight from Hugging Face with the hf.co/ prefix and a quant tag.
    cmd: ollama run hf.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive:Q4_K_M
  - text: See what you've downloaded.
    cmd: ollama list
- id: lm-studio
  name: LM Studio
  url: https://lmstudio.ai
  kind: desktop app
  os: macOS, Windows, Linux
  license: free (proprietary)
  what: 'A polished desktop app: search Hugging Face, see which quant fits your machine, download and chat. Uses MLX on Apple Silicon for extra speed.'
  best: beginners who want zero terminal
  steps:
  - text: Download and install LM Studio from lmstudio.ai.
  - text: Open the Discover tab and search a name from this page, for example "Qwen3.5 9B Uncensored HauhauCS" or "abliterated".
  - text: Pick the Q4_K_M file (LM Studio marks what fits your memory), download, then load it in Chat.
  - text: 'Optional: turn on the local server in the Developer tab to use it from other apps.'
- id: llama-cpp
  name: llama.cpp
  url: https://github.com/ggml-org/llama.cpp
  repo: https://github.com/ggml-org/llama.cpp
  kind: inference engine (CLI + server)
  os: macOS, Windows, Linux
  license: MIT
  what: The engine under most local AI apps, and the origin of the GGUF format. `llama-server` gives you a web chat UI and an OpenAI-compatible API.
  best: maximum speed and control, servers, new architectures first
  steps:
  - text: Install (macOS/Linux with Homebrew).
    cmd: brew install llama.cpp
  - text: 'Windows:'
    cmd: winget install llama.cpp
  - text: Download a model from Hugging Face and serve it with a chat UI at http://localhost:8080.
    cmd: llama-server -hf HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive:Q4_K_M
- id: jan
  name: Jan
  url: https://www.jan.ai
  repo: https://github.com/janhq/jan
  kind: desktop app
  os: macOS, Windows, Linux
  license: Apache 2.0
  what: An open-source, offline ChatGPT-style desktop app built on llama.cpp.
  best: a fully open-source desktop app
  steps:
  - text: Download Jan from jan.ai and install it.
  - text: Open the Hub, paste a Hugging Face model link from this page (for example a GGUF repo) and download the Q4_K_M file.
  - text: Start a new chat and pick the model. Everything stays on your machine.
- id: open-webui
  name: Open WebUI
  url: https://openwebui.com
  repo: https://github.com/open-webui/open-webui
  kind: web UI
  os: any (Python or Docker)
  license: Open WebUI License
  what: 'A self-hosted ChatGPT-style interface for Ollama or any OpenAI-compatible server: chats, documents (RAG), multiple users, image input.'
  best: a ChatGPT-like UI on top of Ollama, for you or your household
  steps:
  - text: Install with pip (Python 3.11).
    cmd: pip install open-webui
  - text: Start it, then open http://localhost:8080. It finds Ollama automatically.
    cmd: open-webui serve
  - text: 'Or with Docker:'
    cmd: docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main
- id: koboldcpp
  name: KoboldCpp
  url: https://github.com/LostRuins/koboldcpp
  repo: https://github.com/LostRuins/koboldcpp
  kind: single-file app
  os: Windows, Linux, macOS, Android (Termux)
  license: AGPL-3.0
  what: 'One executable, no install: load a GGUF and get a story-writing and chat UI plus an API. A favourite for fiction.'
  best: long-form fiction and roleplay, old hardware
  steps:
  - text: 'Linux: download and start the latest build.'
    cmd: curl -fLo koboldcpp-linux-x64 https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux-x64 && chmod +x koboldcpp-linux-x64 && ./koboldcpp-linux-x64
  - text: 'Windows: download koboldcpp.exe from the Releases page and double-click it.'
  - text: Pick a GGUF file (for example Rocinante X 12B Q4_K_M) in the launcher and press Launch.
- id: sillytavern
  name: SillyTavern
  url: https://sillytavern.app
  repo: https://github.com/SillyTavern/SillyTavern
  kind: front-end for chat & roleplay
  os: any (Node.js)
  license: AGPL-3.0
  what: A power-user chat front-end for characters, lorebooks and group chats. Connects to KoboldCpp, Ollama, llama.cpp or LM Studio.
  best: character roleplay and interactive fiction
  steps:
  - text: Get the release branch (needs Git and Node.js).
    cmd: git clone https://github.com/SillyTavern/SillyTavern -b release
  - text: 'Start it (Windows: run Start.bat instead).'
    cmd: cd SillyTavern && ./start.sh
  - text: In the API connections panel, choose your backend (for example KoboldCpp or Ollama) and pick a model.
- id: heretic
  name: Heretic
  url: https://github.com/p-e-w/heretic
  repo: https://github.com/p-e-w/heretic
  kind: decensoring tool
  os: any (Python, GPU recommended)
  license: AGPL-3.0
  what: 'Fully automatic abliteration: it searches for the ablation settings that minimise refusals while keeping the model as close as possible to the original. Many models on this page were made with it.'
  best: making your own uncensored version of any supported model
  steps:
  - text: Install.
    cmd: pip install -U heretic-llm
  - text: Point it at a Hugging Face model; it runs the search and saves or uploads the result.
    cmd: heretic Qwen/Qwen3-4B-Instruct-2507
plans:
- name: Claude Pro
  price: 20
  url: https://claude.com/pricing
  note: $17/mo if billed yearly
- name: ChatGPT Pro
  price: 100
  url: https://chatgpt.com/pricing
  note: lowest of 3 usage tiers
- name: Claude Max
  price: 100
  url: https://claude.com/pricing
- name: Google AI Ultra
  price: 99.99
  url: https://gemini.google/subscriptions/
  note: 5x tier; 20x tier is $199.99
- name: Claude Ultra
  price: 200
  url: https://claude.com/pricing
resources:
- name: Huihui Qwen3.8 27B abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated
  category: Models
  badge: abliterated · ~16.8 GB
  description: 'The most-downloaded abliterated model on Hugging Face this month. Qwen3.8 27B with the refusal direction removed: a strong all-rounder for reasoning, long writing and code, and it reads images.'
  tags:
  - huihui-ai
  - chat
  - reasoning
  - coding
  - vision
- name: Huihui Qwen3.8 27B abliterated · GGUF files
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K 16.8 GB
  description: Quantized GGUF files for Huihui Qwen3.8 27B abliterated, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Qwen3.8 27B Uncensored (HauhauCS Aggressive) · Hugging Face
  url: https://huggingface.co/HauhauCS/Qwen3.8-27B-Uncensored-HauhauCS-Aggressive-MTP-GGUF
  category: Models
  badge: abliterated · ~17.9 GB
  description: Refusals stripped from the weights with no new training data, so it keeps the original model's skills. One of the most-liked uncensored releases of 2026.
  tags:
  - HauhauCS
  - chat
  - reasoning
  - writing
  - vision
- name: Qwen3.6 35B-A3B Uncensored (HauhauCS Aggressive) · Hugging Face
  url: https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive
  category: Models
  badge: abliterated · ~21.2 GB
  description: 'The most-liked uncensored model on Hugging Face (author''s test: 0 refusals out of 465). Mixture-of-experts: only 3B parameters work per token, so it''s fast even on a laptop with 32 GB+.'
  tags:
  - HauhauCS
  - chat
  - reasoning
  - coding
  - agents
  - vision
  command: ollama run hf.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive:Q4_K_M
- name: Huihui Qwen3.6 35B-A3B abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF
  category: Models
  badge: abliterated · ~21.7 GB
  description: huihui-ai's take on the same fast MoE, with multi-token-prediction weights included for faster generation in runtimes that support it.
  tags:
  - huihui-ai
  - chat
  - reasoning
  - coding
  - agents
- name: Huihui Qwen3.5 abliterated (Ollama, 0.8B to 122B) · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3.5-9B-abliterated
  category: Models
  badge: abliterated · ~5.63 GB
  description: 'The easiest start: one Ollama command, every size from phone-friendly 0.8B to 122B. The 9B (numbers shown) is the sweet spot for 16 GB laptops; swap :9b for :4B, :27b or :35b.'
  tags:
  - huihui-ai
  - chat
  - reasoning
  - vision
  command: ollama run huihui_ai/qwen3.5-abliterated:9b
- name: Huihui Qwen3.5 abliterated (Ollama, 0.8B to 122B) · GGUF files
  url: https://huggingface.co/mradermacher/Huihui-Qwen3.5-9B-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K_M 5.63 GB
  description: Quantized GGUF files for Huihui Qwen3.5 abliterated (Ollama, 0.8B to 122B), for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Huihui Qwen3.5 abliterated (Ollama, 0.8B to 122B) · Ollama
  url: https://ollama.com/huihui_ai/qwen3.5-abliterated
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run huihui_ai/qwen3.5-abliterated:9b
- name: Qwen3.5 9B Uncensored (HauhauCS Aggressive) · Hugging Face
  url: https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive
  category: Models
  badge: abliterated · ~5.6 GB
  description: A 9B that runs on almost any modern laptop (8 GB of free memory) with refusals removed. Great first model.
  tags:
  - HauhauCS
  - chat
  - reasoning
  - writing
  command: ollama run hf.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive:Q4_K_M
- name: Qwen3.5 4B Uncensored (HauhauCS Aggressive) · Hugging Face
  url: https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive
  category: Models
  badge: abliterated · ~2.7 GB
  description: Under 3 GB. For old laptops, mini PCs and quick experiments.
  tags:
  - HauhauCS
  - chat
  command: ollama run hf.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive:Q4_K_M
- name: Gemma 4 E4B Uncensored (HauhauCS Aggressive) · Hugging Face
  url: https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive
  category: Models
  badge: abliterated · ~5.3 GB
  description: Google's on-device Gemma 4, unlocked. Built for phones and thin laptops; understands images.
  tags:
  - HauhauCS
  - chat
  - vision
  command: ollama run hf.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive:Q4_K_M
- name: Gemma 4 12B QAT Uncensored (HauhauCS Balanced) · Hugging Face
  url: https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced
  category: Models
  badge: abliterated · ~7.4 GB
  description: Built on Google's quantization-aware-trained weights, so the 4-bit file loses very little quality. The 'Balanced' variant keeps a bit more of Gemma's judgment.
  tags:
  - HauhauCS
  - chat
  - writing
  - vision
  command: ollama run hf.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced:Q4_K_M
- name: Huihui Gemma 4 abliterated (Ollama, E2B to 48B) · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-gemma-4-12B-it-abliterated
  category: Models
  badge: abliterated · ~7.38 GB
  description: Every Gemma 4 size abliterated and one command away in Ollama. Numbers shown are for the 12B; try :e4b on small machines or :31b on a 24 GB GPU.
  tags:
  - huihui-ai
  - chat
  - writing
  - vision
  command: ollama run huihui_ai/gemma-4-abliterated:12b
- name: Huihui Gemma 4 abliterated (Ollama, E2B to 48B) · GGUF files
  url: https://huggingface.co/huihui-ai/Huihui-gemma-4-12B-it-qat-q4_0-unquantized-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K 7.38 GB
  description: Quantized GGUF files for Huihui Gemma 4 abliterated (Ollama, E2B to 48B), for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Huihui Gemma 4 abliterated (Ollama, E2B to 48B) · Ollama
  url: https://ollama.com/huihui_ai/gemma-4-abliterated
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run huihui_ai/gemma-4-abliterated:12b
- name: Gemma 4 26B-A4B QAT Uncensored (HauhauCS Balanced) · Hugging Face
  url: https://huggingface.co/HauhauCS/Gemma4-26B-A4B-QAT-Uncensored-HauhauCS-Balanced-MTP
  category: Models
  badge: abliterated · ~16.8 GB
  description: 'Big-model knowledge at small-model speed: a mixture-of-experts Gemma that only uses 4B parameters per token.'
  tags:
  - HauhauCS
  - chat
  - writing
  - reasoning
  - vision
  command: ollama run hf.co/HauhauCS/Gemma4-26B-A4B-QAT-Uncensored-HauhauCS-Balanced-MTP:Q4_K_M
- name: Gemma 4 31B uncensored (Heretic) · Hugging Face
  url: https://huggingface.co/llmfan46/gemma-4-31B-it-uncensored-heretic-v1-GGUF
  category: Models
  badge: heretic · ~18.7 GB
  description: The biggest dense Gemma 4, decensored with the automatic Heretic tool. Fits a 24 GB GPU at 4-bit.
  tags:
  - llmfan46
  - chat
  - writing
  - reasoning
  - vision
  command: ollama run hf.co/llmfan46/gemma-4-31B-it-uncensored-heretic-v1-GGUF:Q4_K_M
- name: Huihui gpt-oss 20B abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-gpt-oss-20b-BF16-abliterated
  category: Models
  badge: abliterated · ~11.7 GB
  description: OpenAI's own open-weight reasoning model, which is famously strict, with its refusals removed. Good at tool use and step-by-step reasoning.
  tags:
  - huihui-ai
  - chat
  - reasoning
  - agents
  - coding
  command: ollama run huihui_ai/gpt-oss-abliterated:20b
- name: Huihui gpt-oss 20B abliterated · GGUF files
  url: https://huggingface.co/bartowski/huihui-ai_Huihui-gpt-oss-20b-BF16-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K_M 11.7 GB
  description: Quantized GGUF files for Huihui gpt-oss 20B abliterated, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Huihui gpt-oss 20B abliterated · Ollama
  url: https://ollama.com/huihui_ai/gpt-oss-abliterated
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run huihui_ai/gpt-oss-abliterated:20b
- name: Huihui DeepSeek V4 Flash abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-DeepSeek-V4-Flash-abliterated-ds4-GGUF
  category: Models
  badge: abliterated · ~86.7 GB
  description: Frontier-class open weights with refusals removed, 1M-token context. Needs a 128 GB+ Mac or a multi-GPU rig even at 2-bit.
  tags:
  - huihui-ai
  - chat
  - reasoning
  - coding
  - agents
- name: Huihui GLM-5.3 Flash abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-GLM-5.3-Flash-abliterated-GGUF
  category: Models
  badge: abliterated · ~101.8 GB
  description: Z.ai's big agentic coder, unlocked. For a 128 GB+ workstation; strongest on long coding and tool-use tasks.
  tags:
  - huihui-ai
  - chat
  - reasoning
  - coding
  - agents
  - vision
- name: LFM3 1.7B Uncensored · Hugging Face
  url: https://huggingface.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF
  category: Models
  badge: abliterated · ~1.1 GB
  description: About 1 GB. Runs on phones and Raspberry-Pi-class boards. Fast and private, but small-model smart.
  tags:
  - AtomicChat
  - chat
  command: ollama run hf.co/AtomicChat/LFM3-1.7B-Uncensored-GGUF:Q4_K_M
- name: Dolphin Mistral 24B Venice Edition · Hugging Face
  url: https://huggingface.co/dphn/Dolphin-Mistral-24B-Venice-Edition
  category: Models
  badge: uncensored fine-tune · ~14.3 GB
  description: Built with Venice.ai to be 'the most uncensored version of Mistral 24B'; it's the default 'Venice Uncensored' model there. You set the values in the system prompt.
  tags:
  - Dolphin (dphn)
  - chat
  - writing
  command: ollama run hf.co/bartowski/cognitivecomputations_Dolphin-Mistral-24B-Venice-Edition-GGUF:Q4_K_M
- name: Dolphin Mistral 24B Venice Edition · GGUF files
  url: https://huggingface.co/bartowski/cognitivecomputations_Dolphin-Mistral-24B-Venice-Edition-GGUF
  category: GGUF downloads
  badge: Q4_K_M 14.3 GB
  description: Quantized GGUF files for Dolphin Mistral 24B Venice Edition, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - Dolphin (dphn)
  - gguf
- name: Dolphin 3.0 Llama 3.1 8B · Hugging Face
  url: https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B
  category: Models
  badge: uncensored fine-tune · ~4.92 GB
  description: 'The classic: a general-purpose assistant trained to follow your system prompt instead of a company''s. In the official Ollama library.'
  tags:
  - Dolphin (dphn)
  - chat
  - coding
  - agents
  command: ollama run dolphin3
- name: Dolphin 3.0 Llama 3.1 8B · GGUF files
  url: https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF
  category: GGUF downloads
  badge: Q4_K_M 4.92 GB
  description: Quantized GGUF files for Dolphin 3.0 Llama 3.1 8B, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - Dolphin (dphn)
  - gguf
- name: Dolphin 3.0 Llama 3.1 8B · Ollama
  url: https://ollama.com/library/dolphin3
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run dolphin3
- name: Hermes 4.3 36B · Hugging Face
  url: https://huggingface.co/NousResearch/Hermes-4.3-36B
  category: Models
  badge: low-refusal fine-tune · ~21.8 GB
  description: 'Hybrid reasoning model ''aligned to you'': steerable, few refusals, strong at math, code and creative work. Trained in a decentralized run over the internet.'
  tags:
  - Nous Research
  - chat
  - reasoning
  - writing
  - coding
  command: ollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M
- name: Hermes 4.3 36B · GGUF files
  url: https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF
  category: GGUF downloads
  badge: Q4_K_M 21.8 GB
  description: Quantized GGUF files for Hermes 4.3 36B, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - Nous Research
  - gguf
- name: Hermes 4 14B · Hugging Face
  url: https://huggingface.co/NousResearch/Hermes-4-14B
  category: Models
  badge: low-refusal fine-tune · ~9.0 GB
  description: Nous Research's Hermes 4 at a size that fits a 12 GB GPU. Toggle-able thinking, good function calling.
  tags:
  - Nous Research
  - chat
  - reasoning
  - agents
  command: ollama run hf.co/bartowski/NousResearch_Hermes-4-14B-GGUF:Q4_K_M
- name: Hermes 4 14B · GGUF files
  url: https://huggingface.co/bartowski/NousResearch_Hermes-4-14B-GGUF
  category: GGUF downloads
  badge: Q4_K_M 9.0 GB
  description: Quantized GGUF files for Hermes 4 14B, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - Nous Research
  - gguf
- name: Hermes 3 Llama 3.1 8B · Hugging Face
  url: https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B
  category: Models
  badge: low-refusal fine-tune · ~4.9 GB
  description: Still one of the most-downloaded steerable models; great at roleplay personas and following long system prompts. Official Ollama library.
  tags:
  - Nous Research
  - chat
  - writing
  - agents
  command: ollama run hermes3:8b
- name: Hermes 3 Llama 3.1 8B · GGUF files
  url: https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF
  category: GGUF downloads
  badge: Q4_K_M 4.9 GB
  description: Quantized GGUF files for Hermes 3 Llama 3.1 8B, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - Nous Research
  - gguf
- name: Hermes 3 Llama 3.1 8B · Ollama
  url: https://ollama.com/library/hermes3
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run hermes3:8b
- name: Llama 3.1 8B Instruct abliterated · Hugging Face
  url: https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated
  category: Models
  badge: abliterated · ~4.92 GB
  description: The model that made abliteration famous, by the author of the original how-to. A dependable, well-tested baseline.
  tags:
  - mlabonne
  - chat
  command: ollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF:Q4_K_M
- name: Llama 3.1 8B Instruct abliterated · GGUF files
  url: https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K_M 4.92 GB
  description: Quantized GGUF files for Llama 3.1 8B Instruct abliterated, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - mlabonne
  - gguf
- name: Cydonia 24B v4.3 · Hugging Face
  url: https://huggingface.co/TheDrummer/Cydonia-24B-v4.3-GGUF
  category: Models
  badge: low-refusal fine-tune · ~14.3 GB
  description: 'A favourite for fiction and roleplay: lively prose that brings up story details on its own. The author notes it may still occasionally refuse.'
  tags:
  - TheDrummer
  - writing
  - chat
  command: ollama run hf.co/TheDrummer/Cydonia-24B-v4.3-GGUF:Q4_K_M
- name: Rocinante X 12B · Hugging Face
  url: https://huggingface.co/TheDrummer/Rocinante-X-12B-v1-GGUF
  category: Models
  badge: low-refusal fine-tune · ~7.5 GB
  description: Storytelling and adventure model that fits an 8 to 12 GB GPU. Pairs well with SillyTavern or KoboldCpp.
  tags:
  - TheDrummer
  - writing
  - chat
  command: ollama run hf.co/TheDrummer/Rocinante-X-12B-v1-GGUF:Q4_K_M
- name: Orion 26B-A4B v1.1 · Hugging Face
  url: https://huggingface.co/TheDrummer/Orion-26B-A4B-v1.1
  category: Models
  badge: low-refusal fine-tune · ~18.0 GB
  description: 'TheDrummer''s creative-writing tune of the fast Gemma 4 MoE: big-model prose at small-model speed.'
  tags:
  - TheDrummer
  - writing
  - chat
  command: ollama run hf.co/bartowski/TheDrummer_Orion-26B-A4B-v1.1-GGUF:Q4_K_M
- name: Orion 26B-A4B v1.1 · GGUF files
  url: https://huggingface.co/bartowski/TheDrummer_Orion-26B-A4B-v1.1-GGUF
  category: GGUF downloads
  badge: Q4_K_M 18.0 GB
  description: Quantized GGUF files for Orion 26B-A4B v1.1, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - TheDrummer
  - gguf
- name: Huihui Qwen3-Coder 30B-A3B abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated
  category: Models
  badge: abliterated · ~18.6 GB
  description: A fast local coding model that won't refuse security research, reverse engineering or pentest scripting for systems you're allowed to test. Plug it into Continue, Cline or Open WebUI.
  tags:
  - huihui-ai
  - coding
  - agents
  command: ollama run huihui_ai/qwen3-coder-abliterated:30b
- name: Huihui Qwen3-Coder 30B-A3B abliterated · GGUF files
  url: https://huggingface.co/mradermacher/Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated-i1-GGUF
  category: GGUF downloads
  badge: Q4_K_M 18.6 GB
  description: Quantized GGUF files for Huihui Qwen3-Coder 30B-A3B abliterated, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Huihui Qwen3-Coder 30B-A3B abliterated · Ollama
  url: https://ollama.com/huihui_ai/qwen3-coder-abliterated
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run huihui_ai/qwen3-coder-abliterated:30b
- name: Huihui Qwen3-VL 8B abliterated · Hugging Face
  url: https://huggingface.co/huihui-ai/Huihui-Qwen3-VL-8B-Instruct-abliterated
  category: Models
  badge: abliterated · ~5.0 GB
  description: Describe, caption and read any image (screenshots, documents, art) without the 'I can't describe this' replies. Runs on a 16 GB laptop.
  tags:
  - huihui-ai
  - vision
  - chat
  command: ollama run huihui_ai/qwen3-vl-abliterated:8b
- name: Huihui Qwen3-VL 8B abliterated · GGUF files
  url: https://huggingface.co/mradermacher/Huihui-Qwen3-VL-8B-Instruct-abliterated-GGUF
  category: GGUF downloads
  badge: Q4_K_M 5.0 GB
  description: Quantized GGUF files for Huihui Qwen3-VL 8B abliterated, for llama.cpp, LM Studio, Jan, KoboldCpp and Ollama.
  tags:
  - huihui-ai
  - gguf
- name: Huihui Qwen3-VL 8B abliterated · Ollama
  url: https://ollama.com/huihui_ai/qwen3-vl-abliterated
  category: Ollama pages
  badge: one command
  description: All tags and sizes on Ollama.
  tags:
  - ollama
  command: ollama run huihui_ai/qwen3-vl-abliterated:8b
- name: MiniCPM-V 4.7 35B-A3B Uncensored · Hugging Face
  url: https://huggingface.co/AtomicChat/MiniCPM-V-4.7-35B-A3B-Uncensored-GGUF
  category: Models
  badge: abliterated · ~20.1 GB
  description: A strong open vision model with one refusal direction projected out; also shipped as a 106 MB LoRA you can apply to quants you already have. Public refusal measurements.
  tags:
  - AtomicChat
  - vision
  - chat
- name: Ollama (official)
  url: https://ollama.com
  category: Free tools
  badge: model runner (CLI + app)
  description: The one-command way to download and run models. Also serves an OpenAI-compatible API at localhost:11434 that other apps can use.
  tags:
  - MIT
  - free
  command: curl -fsSL https://ollama.com/install.sh | sh
- name: LM Studio (official)
  url: https://lmstudio.ai
  category: Free tools
  badge: desktop app
  description: 'A polished desktop app: search Hugging Face, see which quant fits your machine, download and chat. Uses MLX on Apple Silicon for extra speed.'
  tags:
  - free (proprietary)
  - free
- name: llama.cpp (official)
  url: https://github.com/ggml-org/llama.cpp
  category: Free tools
  badge: inference engine (CLI + server)
  description: The engine under most local AI apps, and the origin of the GGUF format. llama-server gives you a web chat UI and an OpenAI-compatible API.
  tags:
  - MIT
  - free
  command: brew install llama.cpp
- name: Jan (official)
  url: https://www.jan.ai
  category: Free tools
  badge: desktop app
  description: An open-source, offline ChatGPT-style desktop app built on llama.cpp.
  tags:
  - Apache 2.0
  - free
- name: Open WebUI (official)
  url: https://openwebui.com
  category: Free tools
  badge: web UI
  description: 'A self-hosted ChatGPT-style interface for Ollama or any OpenAI-compatible server: chats, documents (RAG), multiple users, image input.'
  tags:
  - Open WebUI License
  - free
  command: pip install open-webui
- name: KoboldCpp (official)
  url: https://github.com/LostRuins/koboldcpp
  category: Free tools
  badge: single-file app
  description: 'One executable, no install: load a GGUF and get a story-writing and chat UI plus an API. A favourite for fiction.'
  tags:
  - AGPL-3.0
  - free
  command: curl -fLo koboldcpp-linux-x64 https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux-x64 && chmod +x koboldcpp-linux-x64 && ./koboldcpp-linux-x64
- name: SillyTavern (official)
  url: https://sillytavern.app
  category: Free tools
  badge: front-end for chat & roleplay
  description: A power-user chat front-end for characters, lorebooks and group chats. Connects to KoboldCpp, Ollama, llama.cpp or LM Studio.
  tags:
  - AGPL-3.0
  - free
  command: git clone https://github.com/SillyTavern/SillyTavern -b release
- name: Heretic (official)
  url: https://github.com/p-e-w/heretic
  category: Free tools
  badge: decensoring tool
  description: 'Fully automatic abliteration: it searches for the ablation settings that minimise refusals while keeping the model as close as possible to the original. Many models on this page were made with it.'
  tags:
  - AGPL-3.0
  - free
  command: pip install -U heretic-llm
- name: Refusal in Language Models Is Mediated by a Single Direction (paper)
  url: https://arxiv.org/abs/2406.11717
  category: Learn
  badge: research · 2024
  description: 'Arditi et al.: refusal is controlled by one direction in the model''s activations; removing it disables refusals. The basis of abliteration.'
  tags:
  - paper
  - abliteration
- name: Uncensor any LLM with abliteration (Maxime Labonne)
  url: https://huggingface.co/blog/mlabonne/abliteration
  category: Learn
  badge: tutorial
  description: The step-by-step blog post that popularised abliteration, with code.
  tags:
  - tutorial
  - abliteration
- name: UGI Leaderboard (Uncensored General Intelligence)
  url: https://huggingface.co/spaces/DontPlanToEnd/UGI-Leaderboard
  category: Learn
  badge: rankings
  description: Community leaderboard that scores models on willingness to answer and on knowledge.
  tags:
  - leaderboard
- name: 'Hugging Face: all "abliterated" models'
  url: https://huggingface.co/models?search=abliterated&sort=downloads
  category: Learn
  badge: search
  description: Every abliterated model on Hugging Face, most downloaded first.
  tags:
  - search
- name: huihui_ai on Ollama
  url: https://ollama.com/huihui_ai
  category: Learn
  badge: 95 models
  description: The biggest set of abliterated models packaged for one-command Ollama use.
  tags:
  - ollama
- name: Use any Hugging Face GGUF with Ollama
  url: https://huggingface.co/docs/hub/ollama
  category: Learn
  badge: docs
  description: Official docs for ollama run hf.co/{user}/{repo}:{quant}.
  tags:
  - docs
  - ollama
- name: 'Uncensored AI: the 21 essentials (openvibes)'
  url: https://openvibes.si/uncensored-ai
  category: Learn
  badge: 21 essentials
  description: 'Our shorter companion list: where to find uncensored models and the apps to run them.'
  tags:
  - openvibes
---

## FAQ

### Are uncensored AI models free?

Yes. Every model on this page is open-weight and free to download from Hugging Face or Ollama, and every tool listed (Ollama, LM Studio, llama.cpp, Jan, Open WebUI, KoboldCpp, SillyTavern, Heretic) is free. Your only cost is the electricity of a computer you already own.

### Are uncensored AI models legal?

Downloading and running open-weight models on your own computer is legal in most countries. Each model has a licence (Apache 2.0, MIT, Llama or similar); follow it, and follow the law. Removing refusals does not make illegal uses legal.

### What is the difference between abliterated and uncensored?

"Uncensored" is the general term. An **uncensored fine-tune** (like Dolphin) is retrained on new data. An **abliterated** model has its refusal direction mathematically removed from the weights without retraining. **Heretic** is a tool that does abliteration automatically.

### What is the best uncensored model I can run?

On a 16 GB laptop: Qwen3.5 9B uncensored or Gemma 4 12B uncensored. On a 24 GB GPU: Qwen3.8 27B abliterated or Gemma 4 31B Heretic. On a 64 GB+ Mac: the Qwen3.6 35B-A3B MoE. For fiction: Cydonia 24B or Rocinante X 12B. Use the model finder above to filter by your hardware.

### Can I run these on 8 GB of RAM or VRAM?

Yes: models up to about 8B parameters at 4-bit (files around 5 GB), such as Qwen3.5 4B or 9B uncensored, Gemma 4 E4B uncensored, Dolphin 3.0 8B or LFM3 1.7B. Try the calculator above.

### What is GGUF and what does Q4_K_M mean?

GGUF is the model file format used by llama.cpp and the apps built on it. Q4_K_M is a 4-bit quantization (about 4.9 bits per weight) that keeps most of the quality at about 30% of the full-precision size. It's the usual default.

### Are they private?

Yes. After the one-time download, the model runs entirely on your computer and works offline, so your prompts never leave your machine.

### Are they as good as ChatGPT or Claude?

The best paid frontier models are still smarter. But 2026 open models in the 27B to 35B range are very capable for writing, coding and everyday questions, cost $0, run offline and don't refuse ordinary requests.
