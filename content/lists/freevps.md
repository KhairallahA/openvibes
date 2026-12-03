---
title: Every free VPS and server you can run for $0
shortTitle: Free VPS
hook: F*CK PAYING FOR VPS
description: '133 free VPS, cloud credit, GPU notebook, app hosting and server tools, checked on official pages: always-free VMs, trial credits, free containers, databases, edge and self-host panels. What ''free'' really includes, with no guessed limits.'
lede: Always-free VMs, trial credits, free GPU notebooks, app and container hosts, databases, edge functions and the self-host tools to run them. 133 hand-checked items. Every limit below was read on the provider's official page on 3 Dec 2026. If a page gave no number, we left it out.
category: Dev tools
tags:
- free vps
- free hosting
- cloud
- always free
- servers
- docker
- bots
icon: ▣
accent: '#34d399'
updated: '2026-12-03'
verified: '2026-12-03'
featured: true
stats:
- value: '133'
  label: hand-checked items
  note: VMs, credits, hosting, tools
- value: '13'
  label: sections
  note: servers to monitoring
- value: 2 OCPU / 12 GB
  label: Oracle Arm, always free
  note: card needed to verify
roadmap:
- title: Pick a free server
  phase: Day 1
  category: Always-free servers & VMs
  summary: Start with Oracle's Always Free VMs if you can pass card verification, or Google's e2-micro. Read the idle-reclaim and region rules before you build on them.
  topics:
  - VPS
  - always-free
- title: Claim trial credits
  phase: Day 1
  category: Free credits & trial clouds
  summary: Credits from Google Cloud, AWS, Azure and Oracle give you room to test bigger machines. They expire, so treat them as a bonus, not a plan.
  topics:
  - credits
  - trials
- title: Deploy an app or bot
  phase: Week 1
  category: Free app & container hosting
  summary: Render, Railway, Fly.io, Koyeb and others host small services free. Most sleep when idle, so expect cold starts.
  topics:
  - PaaS
  - sleep
  - containers
- title: Add a database
  phase: Week 1
  category: Free databases & storage
  summary: Supabase, Neon, Turso, MongoDB Atlas, Upstash and Cloudflare D1 or R2 cover state, queues and files without a paid plan.
  topics:
  - Postgres
  - Redis
  - storage
- title: Go edge or serverless
  phase: Week 2
  category: Free edge, serverless & static
  summary: Workers, Lambda, Azure Functions and static hosts are a better fit than a VM for webhooks, APIs and sites.
  topics:
  - serverless
  - edge
- title: Run your own panel
  phase: Week 2
  category: Self-host panels & deploy tools
  summary: Install Docker, then Coolify, Dokploy or CapRover on your free VM to deploy apps with a UI.
  topics:
  - Docker
  - panel
- title: Connect, route and secure it
  phase: Week 3
  category: Tunnels, VPN, DNS & TLS
  summary: Tailscale or Cloudflare Tunnel for access, Caddy or Traefik for HTTPS, and free DNS for names.
  topics:
  - VPN
  - DNS
  - TLS
- title: Monitor and harden
  phase: Week 3
  category: Monitor, secure & manage
  summary: Uptime Kuma, Healthchecks, fail2ban and a firewall keep a free box alive and quiet.
  topics:
  - uptime
  - security
items:
- name: Oracle Cloud Always Free
  url: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
  category: Always-free servers & VMs
  badge: no time limit · card needed
  description: The one real always-on free VPS deal. The docs list up to two AMD micro VMs, plus Arm Ampere A1 capacity that works out to 2 OCPUs and 12 GB of memory per month. Idle instances can be reclaimed if CPU, network and (on Arm) memory stay under 20% for 7 days. Oracle accepts credit cards and card-like debit cards, not prepaid or virtual ones.
  tags:
  - always-free
  - VPS
  - Arm
  - card required
  verified: '2026-12-03'
- name: Google Cloud e2-micro
  url: https://cloud.google.com/free/docs/free-cloud-features
  category: Always-free servers & VMs
  badge: 1 VM a month · 3 US regions
  description: One non-preemptible e2-micro VM per month, only in us-west1, us-central1 or us-east1, with 30 GB-months of standard persistent disk and 1 GB of outbound transfer from North America. Usage is counted in hours across your e2-micros. GPUs and TPUs are never part of the free tier.
  tags:
  - always-free
  - VPS
  - Linux
  verified: '2026-12-03'
- name: AWS Free Tier (Free plan)
  url: https://aws.amazon.com/free/
  category: Always-free servers & VMs
  badge: $100 + up to $100 credits · 6 months
  description: New accounts on the Free plan get $100 in credits and can earn up to $100 more over six months. The account closes after six months or when credits run out unless you move to a paid plan. A separate group of 30+ services is always free within monthly limits.
  tags:
  - trial
  - credits
  - EC2
  - always-free
  verified: '2026-12-03'
- name: Azure free account
  url: https://azure.microsoft.com/en-us/pricing/free-services/
  category: Always-free servers & VMs
  badge: 12 months + always-free services
  description: Microsoft lists 65+ services that stay free within monthly amounts for as long as you have an account, plus a second group free for your first 12 months (new customers only). Check each service's monthly amount on that page before you count on it.
  tags:
  - always-free
  - 12 months
  - VM
  verified: '2026-12-03'
- name: InstaBox
  url: https://instabox.sh/pricing
  category: Always-free servers & VMs
  badge: free plan · 4 vCPU / 8 GiB
  description: A cloud Linux dev machine from the command line. The free plan gives one machine with 4 vCPU and 8 GiB, a 20 GiB disk, 5 snapshots and 100 GiB of egress a month. It pauses after 30 idle minutes and each run starts with a 120-minute cap that grows with use up to 480.
  tags:
  - dev box
  - free plan
  - agents
  - CLI
  verified: '2026-12-03'
- name: Fly.io Free plan
  url: https://fly.io/docs/about/free-trial/
  category: Always-free servers & VMs
  badge: $1 no-card credit, $5/month with a card
  description: 'Every account starts on the Free plan: $1 one-time credit (expires after 7 days) with no card, or $5 of usage each month once you add a card. Limits: 1 member, up to 3 Machines, volumes up to 5 GB each, and one Developer-plan Postgres cluster.'
  tags:
  - Machines
  - free plan
  - containers
  - card optional
  verified: '2026-12-03'
- name: Oracle Cloud Free Tier credit
  url: https://www.oracle.com/cloud/free/
  category: Free credits & trial clouds
  badge: $300 for 30 days + Always Free
  description: Oracle's sign-up flow starts with a US$300 credit for 30 days across all OCI services. After that you either keep the Always Free resources or switch to pay-as-you-go. It is the same account that gets the always-free VMs.
  tags:
  - credits
  - trial
  - 30 days
  verified: '2026-12-03'
- name: Google Cloud Free Program
  url: https://cloud.google.com/free
  category: Free credits & trial clouds
  badge: $300 credit · 20+ free-tier products
  description: New customers get $300 in credit to try Google Cloud, and you are not charged until you upgrade to a paid account. Separately, 20+ products have a free tier, including Compute Engine and BigQuery.
  tags:
  - credits
  - trial
  - free tier
  verified: '2026-12-03'
- name: Azure $200 credit
  url: https://azure.microsoft.com/en-us/free/
  category: Free credits & trial clouds
  badge: $200 within 30 days
  description: The Azure free account includes $200 to use on Azure services within 30 days, with spending protection so a card is not charged. Free monthly amounts of 20+ services last 12 months for new customers.
  tags:
  - credits
  - trial
  - 30 days
  verified: '2026-12-03'
- name: Kamatera free trial
  url: https://www.kamatera.com/free-trial/
  category: Free credits & trial clouds
  badge: $100 for 30 days
  description: The page title advertises a $100 free trial for 30 days on its cloud servers. Read the sign-up terms for verification steps before you rely on it.
  tags:
  - trial
  - VPS
  - 30 days
  verified: '2026-12-03'
- name: Civo
  url: https://www.civo.com/pricing
  category: Free credits & trial clouds
  badge: $250 sign-up credit
  description: Civo's pricing page advertises $250 of free credit when you sign up. Credits are for its cloud and managed Kubernetes, and the offer can change, so confirm the amount when you register.
  tags:
  - credits
  - Kubernetes
  - trial
  verified: '2026-12-03'
- name: OVHcloud Public Cloud free trial
  url: https://us.ovhcloud.com/public-cloud/
  category: Free credits & trial clouds
  badge: free trial · amount on sign-up
  description: OVHcloud lists a Public Cloud Free Trial to try its cloud at no cost. The credit amount and conditions are shown when you sign up, so we do not quote a number here.
  tags:
  - trial
  - cloud
  - VPS
  verified: '2026-12-03'
- name: Alibaba Cloud free trial
  url: https://www.alibabacloud.com/campaign/free-trial
  category: Free credits & trial clouds
  badge: ECS trial with $90 credit
  description: Alibaba Cloud's free-trial campaign page advertises ECS with $90 in credits and many instance specs. Eligibility depends on your account and region.
  tags:
  - trial
  - ECS
  - credits
  verified: '2026-12-03'
- name: Firebase Spark and Blaze
  url: https://firebase.google.com/pricing
  category: Free credits & trial clouds
  badge: 'Spark: no card · Blaze: $300 if eligible'
  description: Firebase's no-cost Spark plan needs no payment method and has usage limits. Its pay-as-you-go Blaze plan can include $300 in free credit if you are eligible.
  tags:
  - free plan
  - BaaS
  - credits
  verified: '2026-12-03'
- name: Google Colab
  url: https://research.google.com/colaboratory/faq.html
  category: Free GPU & notebook compute
  badge: free GPUs and TPUs, not guaranteed
  description: Hosted Jupyter notebooks with free access to GPUs and TPUs. Google says resources are not guaranteed or unlimited and limits fluctuate, which is how it keeps the free tier free.
  tags:
  - notebook
  - GPU
  - TPU
  - free
  verified: '2026-12-03'
- name: Kaggle Notebooks
  url: https://www.kaggle.com/docs/notebooks
  category: Free GPU & notebook compute
  badge: free notebooks · quota in your account
  description: Free hosted notebooks with accelerator options on Kaggle. We could not read the quota from the docs page, so check your account for the current weekly allowance.
  tags:
  - notebook
  - GPU
  - free
  verified: '2026-12-03'
- name: Lightning AI
  url: https://lightning.ai/pricing
  category: Free GPU & notebook compute
  badge: 'Free: up to 30 credits to start'
  description: The Free plan lists up to 30 credits to start, 2 seats, up to 2 concurrent GPUs and 50 GB of persistent storage. One Studio can run free 24/7 but must be restarted every 4 hours. No card needed to start.
  tags:
  - studio
  - GPU
  - free plan
  - dev env
  verified: '2026-12-03'
- name: Hugging Face Spaces
  url: https://huggingface.co/docs/hub/spaces-overview
  category: Free GPU & notebook compute
  badge: 'CPU Basic: 2 vCPU, 16 GB RAM'
  description: Spaces default hardware is CPU Basic (2 vCPU, 16 GB) at no hourly cost. Static Spaces are free for everyone. Gradio and Docker Spaces that run on compute need a paid plan to create, though free accounts can host up to 2 Gradio Spaces on ZeroGPU.
  tags:
  - hosting
  - ZeroGPU
  - demos
  verified: '2026-12-03'
- name: Hugging Face ZeroGPU
  url: https://huggingface.co/docs/hub/spaces-gpus
  category: Free GPU & notebook compute
  badge: shared GPU for Spaces
  description: ZeroGPU gives Spaces short bursts of shared GPU time. The docs spell out which accounts can host or use it, so read them before building around it.
  tags:
  - GPU
  - Spaces
  - inference
  verified: '2026-12-03'
- name: Modal Starter
  url: https://modal.com/pricing
  category: Free GPU & notebook compute
  badge: $30/month free credits
  description: The Starter plan is $0 plus compute and includes $30 per month of free credits, 3 seats, up to 250 containers and 10 GPU concurrency. Useful for serverless GPU jobs without a standing server.
  tags:
  - serverless
  - GPU
  - free credits
  verified: '2026-12-03'
- name: Databricks Free Edition
  url: https://www.databricks.com/learn/free-edition
  category: Free GPU & notebook compute
  badge: perpetually free · not for production
  description: Databricks says Free Edition is provided at no cost and is perpetually free. It uses smaller compute and warehouse sizes with fair-use limits and is not for production or commercial use.
  tags:
  - notebooks
  - data
  - free
  verified: '2026-12-03'
- name: Deepnote Free
  url: https://deepnote.com/pricing
  category: Free GPU & notebook compute
  badge: 2 vCPU · 5 GB RAM
  description: The Free plan lists up to 3 editors, 5 projects, limited AI, basic machines with 5 GB RAM and 2 vCPU, and 7-day revision history.
  tags:
  - notebook
  - free plan
  - data
  verified: '2026-12-03'
- name: Render free web services
  url: https://render.com/docs/free
  category: Free app & container hosting
  badge: 750 free instance hours
  description: Each workspace gets 750 Free instance hours per month. A Free web service spins down after 15 idle minutes and takes about a minute to wake, and its local filesystem is wiped on redeploy. Free Postgres expires 30 days after creation.
  tags:
  - PaaS
  - web service
  - sleeps
  verified: '2026-12-03'
- name: Railway Free plan
  url: https://docs.railway.com/reference/pricing/free-trial
  category: Free app & container hosting
  badge: $5/month · no card · sleeps
  description: 'The Free plan includes $5 of usage a month with no credit card: 1 project, up to 3 services (each up to 1 vCPU and 0.5 GB RAM), single-node databases and small volume and bucket storage. Services sleep after 5 to 10 minutes without outbound traffic. New accounts also get a 30-day trial with higher limits.'
  tags:
  - PaaS
  - databases
  - free plan
  verified: '2026-12-03'
- name: Koyeb Free Instance
  url: https://www.koyeb.com/docs/reference/instances
  category: Free app & container hosting
  badge: 512 MB · 0.1 vCPU · 2 GB
  description: One free web service per organization, 512 MB RAM, 0.1 vCPU and 2 GB SSD, in Frankfurt or Washington D.C. It scales to zero, cannot be a worker, and Koyeb says not to use it for production.
  tags:
  - PaaS
  - scale to zero
  - hobby
  verified: '2026-12-03'
- name: Northflank Sandbox
  url: https://northflank.com/pricing
  category: Free app & container hosting
  badge: 2 services · 2 jobs · 1 database
  description: The free Sandbox lists 2 services, 2 jobs and 1 database. A valid payment method is required to help prevent abuse.
  tags:
  - containers
  - card required
  - PaaS
  verified: '2026-12-03'
- name: Back4app Containers
  url: https://www.back4app.com/pricing/container-as-a-service
  category: Free app & container hosting
  badge: 'Free: 0.25 CPU · 256 MB'
  description: The free container tier gives 0.25 shared CPU, 256 MB RAM and 100 GB of transfer with GitHub deploys and custom Docker containers, in the USA region.
  tags:
  - containers
  - Docker
  - free plan
  verified: '2026-12-03'
- name: Leapcell Hobby
  url: https://leapcell.io/pricing
  category: Free app & container hosting
  badge: 20 projects · up to 3 vCPU
  description: The $0 Hobby plan lists 20 services (Next.js, Python, Go, Rust and more), up to 3 vCPUs and 4 GB RAM per project, one free PostgreSQL database, custom domains and SSL.
  tags:
  - serverless
  - PaaS
  - Postgres
  verified: '2026-12-03'
- name: Wasmer Hobby
  url: https://wasmer.io/pricing
  category: Free app & container hosting
  badge: free for personal, non-commercial
  description: The Hobby plan is free hosting for personal, non-commercial projects. Wasmer is a runtime-and-edge platform for WebAssembly and app deployment.
  tags:
  - WebAssembly
  - edge
  - hobby
  verified: '2026-12-03'
- name: Vercel Hobby
  url: https://vercel.com/pricing
  category: Free app & container hosting
  badge: $0 · hobby
  description: Hobby is $0 a month for personal projects, with Git deploys, a global CDN and Fluid compute. Pro starts at $20. Good for front ends and light API routes, not for long-running servers.
  tags:
  - frontend
  - serverless
  - free plan
  verified: '2026-12-03'
- name: Netlify Free
  url: https://www.netlify.com/pricing/
  category: Free app & container hosting
  badge: free forever
  description: The Free plan is listed as free forever for build and deploy, with unlimited deploy previews, your own domain and a global CDN.
  tags:
  - static
  - frontend
  - free plan
  verified: '2026-12-03'
- name: Supabase Free
  url: https://supabase.com/pricing
  category: Free databases & storage
  badge: 2 active projects · 500 MB
  description: Free projects get 500 MB of database, 50,000 monthly active users, 5 GB egress and 1 GB file storage on shared CPU. Free projects pause after one week of inactivity and you can have 2 active projects.
  tags:
  - Postgres
  - auth
  - BaaS
  verified: '2026-12-03'
- name: Neon Free
  url: https://neon.com/pricing
  category: Free databases & storage
  badge: free plan · serverless Postgres
  description: Neon's pricing page headlines a Free plan with up to 100 projects. It is serverless Postgres with branching. Read the plan table for current storage and compute caps.
  tags:
  - Postgres
  - serverless
  - free plan
  verified: '2026-12-03'
- name: Turso
  url: https://turso.tech/pricing
  category: Free databases & storage
  badge: start free · no card
  description: Turso says you can start free with no credit card. It hosts SQLite-compatible databases at the edge, cheap enough that creating one costs almost nothing.
  tags:
  - SQLite
  - edge
  - free plan
  verified: '2026-12-03'
- name: MongoDB Atlas M0
  url: https://www.mongodb.com/pricing
  category: Free databases & storage
  badge: 512 MB · free forever
  description: The M0 cluster has 512 MB of storage on shared RAM and vCPUs and is listed as free forever. Larger tiers start at M2.
  tags:
  - MongoDB
  - free tier
  - database
  verified: '2026-12-03'
- name: Upstash Redis
  url: https://upstash.com/pricing
  category: Free databases & storage
  badge: 250 MB · 500K commands/month
  description: The Free plan includes 250 MB of data, 10 GB of monthly bandwidth and 500K monthly commands. Good for queues, rate limits and bot state.
  tags:
  - Redis
  - serverless
  - free plan
  verified: '2026-12-03'
- name: Redis Cloud
  url: https://redis.io/pricing/
  category: Free databases & storage
  badge: 'Free: 30 MB'
  description: The Always Free tier is a 30 MB single database on shared cloud with community support and best-effort SLA.
  tags:
  - Redis
  - free tier
  - cache
  verified: '2026-12-03'
- name: Appwrite Cloud Free
  url: https://appwrite.io/pricing
  category: Free databases & storage
  badge: free plan
  description: Appwrite's Free plan covers auth, databases, storage and functions with resource limits. When you hit a limit the project freezes into read-only mode until you upgrade or the cycle resets.
  tags:
  - BaaS
  - auth
  - open source
  verified: '2026-12-03'
- name: Cloudflare R2
  url: https://developers.cloudflare.com/r2/pricing/
  category: Free databases & storage
  badge: 10 GB-month free · no egress fees
  description: The R2 free tier covers 10 GB-month of Standard storage, 1 million Class A and 10 million Class B operations per month, and free egress. Infrequent Access storage is excluded.
  tags:
  - object storage
  - S3
  - egress
  verified: '2026-12-03'
- name: Cloudflare D1
  url: https://developers.cloudflare.com/d1/platform/pricing/
  category: Free databases & storage
  badge: SQLite · 5 GB on free plan
  description: D1's Free plan has daily row limits and 5 GB of total storage across up to 10 databases, with no egress charge.
  tags:
  - SQLite
  - Workers
  - database
  verified: '2026-12-03'
- name: Cloudflare Workers KV
  url: https://developers.cloudflare.com/kv/platform/pricing/
  category: Free databases & storage
  badge: 100,000 reads a day
  description: 'On the Free plan: 100,000 key reads, 1,000 writes, 1,000 deletes and 1,000 list requests per day.'
  tags:
  - key-value
  - Workers
  - free plan
  verified: '2026-12-03'
- name: Backblaze B2
  url: https://www.backblaze.com/cloud-storage/pricing
  category: Free databases & storage
  badge: first 10 GB always free
  description: B2 says the first 10 GB of storage is always free. Egress up to 3x your monthly average storage is free, and free through many CDN and compute partners.
  tags:
  - object storage
  - backup
  - S3
  verified: '2026-12-03'
- name: Cloudflare Workers
  url: https://developers.cloudflare.com/workers/platform/pricing/
  category: Free edge, serverless & static
  badge: 100,000 requests a day
  description: The Free plan allows 100,000 requests per day with 10 ms of CPU time per invocation and no charge for duration. It also covers Pages Functions and a slice of KV.
  tags:
  - edge
  - serverless
  - JavaScript
  verified: '2026-12-03'
- name: Cloudflare Workers AI
  url: https://developers.cloudflare.com/workers-ai/platform/pricing/
  category: Free edge, serverless & static
  badge: 10,000 Neurons a day
  description: Everyone gets 10,000 Neurons per day at no charge. Past that you need the Workers Paid plan at $0.011 per 1,000 Neurons.
  tags:
  - inference
  - edge
  - free allowance
  verified: '2026-12-03'
- name: Cloudflare Pages
  url: https://developers.cloudflare.com/pages/platform/limits/
  category: Free edge, serverless & static
  badge: 'Free: 500 builds a month'
  description: 'Static hosting with Git deploys. Free plan limits: 1 build at a time, 500 builds per month, builds time out after 20 minutes.'
  tags:
  - static
  - JAMstack
  - free plan
  verified: '2026-12-03'
- name: AWS Lambda
  url: https://aws.amazon.com/lambda/pricing/
  category: Free edge, serverless & static
  badge: 1M requests a month free
  description: The pricing page says the free tier provides 1 million requests per month. Compute duration is metered separately.
  tags:
  - serverless
  - AWS
  - free tier
  verified: '2026-12-03'
- name: Google Cloud Run
  url: https://cloud.google.com/run/pricing
  category: Free edge, serverless & static
  badge: free tier applies
  description: Cloud Run bills on use after a free tier is applied. Check the page for the current free quantities in your region before sizing a bot.
  tags:
  - serverless
  - containers
  - GCP
  verified: '2026-12-03'
- name: Azure Functions
  url: https://azure.microsoft.com/en-us/pricing/details/functions/
  category: Free edge, serverless & static
  badge: 1M requests · 400,000 GB-s
  description: The Consumption plan includes a monthly free grant of 1 million requests and 400,000 GB-seconds per subscription across all function apps.
  tags:
  - serverless
  - Azure
  - free grant
  verified: '2026-12-03'
- name: Deno Deploy
  url: https://deno.com/deploy/pricing
  category: Free edge, serverless & static
  badge: Free plan
  description: The Free plan is $0 a month for personal use and smaller projects. Pro is $20.
  tags:
  - edge
  - TypeScript
  - serverless
  verified: '2026-12-03'
- name: Pipedream
  url: https://pipedream.com/pricing
  category: Free edge, serverless & static
  badge: Free · no card
  description: Free plan with no credit card, every feature in development, 3,000+ connectors and unlimited team members. You pay when workflows go to production.
  tags:
  - automation
  - workflows
  - webhooks
  verified: '2026-12-03'
- name: GitHub Pages
  url: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
  category: Free edge, serverless & static
  badge: 1 GB site · 100 GB soft bandwidth
  description: Free static hosting from a repo. Published sites may be no larger than 1 GB, deployments time out after 10 minutes, and there is a soft bandwidth limit of 100 GB a month.
  tags:
  - static
  - docs
  - GitHub
  verified: '2026-12-03'
- name: GitLab Pages
  url: https://docs.gitlab.com/user/project/pages/
  category: Free edge, serverless & static
  badge: static hosting from CI
  description: Publish static sites from a GitLab CI pipeline. See the docs for what your plan includes.
  tags:
  - static
  - CI
  - GitLab
  verified: '2026-12-03'
- name: GitHub Codespaces
  url: https://docs.github.com/en/billing/concepts/product-billing/github-codespaces
  category: Cloud dev boxes & shells
  badge: 'Free: 15 GB-month · 120 hrs'
  description: The billing docs list GitHub Free personal accounts at 15 GB-month storage and 120 hours of compute a month. Pro is 20 GB-month and 180 hours.
  tags:
  - cloud IDE
  - VS Code
  - dev container
  verified: '2026-12-03'
- name: Google Cloud Shell
  url: https://cloud.google.com/shell/docs
  category: Cloud dev boxes & shells
  badge: browser terminal with gcloud
  description: A browser-based shell with the gcloud CLI preinstalled for managing Google Cloud, useful for quick server work from any machine.
  tags:
  - terminal
  - gcloud
  - browser
  verified: '2026-12-03'
- name: StackBlitz
  url: https://stackblitz.com/pricing
  category: Cloud dev boxes & shells
  badge: free Personal plan
  description: A browser IDE that runs Node.js in the tab. The free Personal plan includes unlimited public projects and GitHub repositories.
  tags:
  - browser IDE
  - Node.js
  - free plan
  verified: '2026-12-03'
- name: serv00
  url: https://www.serv00.com/
  category: Free web, shell & game hosting
  badge: 3 GB SSD · 100 sites · 16 databases
  description: A non-profit free web hosting platform with 3 GB of SSD, unlimited data transfer, support for up to 100 websites and 16 databases, and no ads. Shell access is part of the panel, so people use it for small bots.
  tags:
  - shared hosting
  - SSH
  - free
  verified: '2026-12-03'
- name: alwaysdata Free
  url: https://www.alwaysdata.com/en/pricing/
  category: Free web, shell & game hosting
  badge: 1 GB SSD · 256 MB RAM
  description: 'The Free plan is listed as an ad-free plan available for life: 1 GB SSD, 256 MB RAM, a quarter CPU and 3 days of backups.'
  tags:
  - shared hosting
  - free plan
  - web
  verified: '2026-12-03'
- name: InfinityFree
  url: https://www.infinityfree.com/
  category: Free web, shell & game hosting
  badge: PHP · MySQL · free SSL
  description: Free hosting since 2012 with PHP, MySQL and free SSL certificates and no ads. Good for sites, not for long-running processes.
  tags:
  - shared hosting
  - PHP
  - MySQL
  verified: '2026-12-03'
- name: Neocities
  url: https://neocities.org/supporter
  category: Free web, shell & game hosting
  badge: free static site
  description: Create a free site with no ads. Supporter plans exist and fund the service.
  tags:
  - static
  - hobby
  - web
  verified: '2026-12-03'
- name: Aternos
  url: https://aternos.org/
  category: Free web, shell & game hosting
  badge: free Minecraft servers
  description: Free Minecraft server hosting, advertised as free forever.
  tags:
  - game server
  - Minecraft
  - free
  verified: '2026-12-03'
- name: FreeMCHost
  url: https://freemchost.com/
  category: Free web, shell & game hosting
  badge: free Minecraft hosting · no card
  description: Free Minecraft server hosting, advertised as free forever with no credit card required.
  tags:
  - game server
  - Minecraft
  - free
  verified: '2026-12-03'
- name: GitHub Student Developer Pack
  url: https://education.github.com/pack
  category: Student, startup & open-source programs
  badge: free for verified students
  description: A bundle of partner offers for verified students, including domains and cloud credits. Offers rotate, so read the current list.
  tags:
  - students
  - bundle
  - credits
  verified: '2026-12-03'
- name: GitHub Education
  url: https://github.com/education
  category: Student, startup & open-source programs
  badge: students and teachers
  description: The entry point to GitHub's student and teacher programs, including the Student Developer Pack.
  tags:
  - students
  - teachers
  - GitHub
  verified: '2026-12-03'
- name: Azure for Students
  url: https://azure.microsoft.com/en-us/free/students/
  category: Student, startup & open-source programs
  badge: $100 credit · full-time students
  description: 'For full-time university students: free-amount services plus a $100 credit. The page says no credit card is required to sign up, though a card may be asked for identity checks or paid services.'
  tags:
  - students
  - credits
  - Azure
  verified: '2026-12-03'
- name: AWS Activate
  url: https://aws.amazon.com/startups/credits
  category: Student, startup & open-source programs
  badge: up to $200K for eligible startups
  description: AWS lists credits of up to $200K for eligible startups. Approval and amounts depend on your stage and partner status.
  tags:
  - startups
  - credits
  - AWS
  verified: '2026-12-03'
- name: Cloudflare for Startups
  url: https://www.cloudflare.com/forstartups/
  category: Student, startup & open-source programs
  badge: up to $350k in credits for a year
  description: Cloudflare says early-stage companies can receive up to $350,000 in credits for a year, depending on program tier.
  tags:
  - startups
  - credits
  - edge
  verified: '2026-12-03'
- name: Microsoft for Startups Founders Hub
  url: https://www.microsoft.com/en-us/startups
  category: Student, startup & open-source programs
  badge: Azure startup credits
  description: Microsoft's startup program, with Azure credits and resources. Eligibility and credit levels are shown during application.
  tags:
  - startups
  - credits
  - Azure
  verified: '2026-12-03'
- name: DigitalOcean Hatch
  url: https://www.digitalocean.com/hatch
  category: Student, startup & open-source programs
  badge: credits for early-stage startups
  description: DigitalOcean's startup program. The page mentions credits, and says selected startups may be invited to apply for GPU credit packages.
  tags:
  - startups
  - credits
  - GPU
  verified: '2026-12-03'
- name: NVIDIA Inception
  url: https://www.nvidia.com/en-us/startups/
  category: Student, startup & open-source programs
  badge: startup program
  description: NVIDIA's program for AI startups. Check the page for what is offered to your company.
  tags:
  - startups
  - AI
  - GPU
  verified: '2026-12-03'
- name: GitLab for Open Source
  url: https://about.gitlab.com/solutions/open-source/
  category: Student, startup & open-source programs
  badge: program for OSS projects
  description: GitLab's program for qualifying open source projects. Eligibility and benefits are listed on the page.
  tags:
  - open source
  - CI
  - program
  verified: '2026-12-03'
- name: Vercel Open Source Program
  url: https://vercel.com/open-source-program
  category: Student, startup & open-source programs
  badge: for OSS maintainers
  description: Vercel's program for open source projects. See the page for current benefits and how to apply.
  tags:
  - open source
  - hosting
  - program
  verified: '2026-12-03'
- name: Netlify Open Source
  url: https://www.netlify.com/open-source/
  category: Student, startup & open-source programs
  badge: for OSS projects
  description: Netlify's program for open source projects. Apply from the page.
  tags:
  - open source
  - hosting
  - program
  verified: '2026-12-03'
- name: GitHub Actions
  url: https://docs.github.com/en/billing/concepts/product-billing/github-actions
  category: Student, startup & open-source programs
  badge: free on public repos
  description: Standard GitHub-hosted runners in public repositories and self-hosted runners are free. Private repos use an included allowance that depends on your plan.
  tags:
  - CI
  - automation
  - scheduler
  verified: '2026-12-03'
- name: CircleCI Free
  url: https://circleci.com/pricing/
  category: Student, startup & open-source programs
  badge: 6,000 build minutes · 5 users
  description: The Free plan lists up to 6,000 build minutes on small Docker resources and 5 active users a month, with no credit card required.
  tags:
  - CI
  - free plan
  - builds
  verified: '2026-12-03'
- name: Coolify
  url: https://coolify.io/docs/
  category: Self-host panels & deploy tools
  badge: self-host PaaS
  description: 'Self-hostable app deployment panel: connect a server, deploy from Git or Docker, manage databases and domains. Install it on a free VM to get a Heroku-style flow.'
  tags:
  - panel
  - Docker
  - PaaS
  verified: '2026-12-03'
- name: Dokploy
  url: https://docs.dokploy.com/
  category: Self-host panels & deploy tools
  badge: self-host PaaS
  description: Open source deploy manager for apps and databases on your own server, with Docker Compose and Swarm support.
  tags:
  - panel
  - Docker
  - PaaS
  verified: '2026-12-03'
- name: CapRover
  url: https://caprover.com/
  category: Self-host panels & deploy tools
  badge: Docker + Nginx PaaS
  description: A self-hosted app platform that deploys Dockerised apps with a web UI and CLI.
  tags:
  - panel
  - Docker
  - PaaS
  verified: '2026-12-03'
- name: Portainer CE
  url: https://docs.portainer.io/
  category: Self-host panels & deploy tools
  badge: Docker UI
  description: Web UI for managing Docker and Kubernetes. The Community Edition is the free build.
  tags:
  - Docker
  - UI
  - containers
  verified: '2026-12-03'
- name: Dokku
  url: https://dokku.com/
  category: Self-host panels & deploy tools
  badge: tiny Heroku-style PaaS
  description: A small Docker-powered PaaS that runs on a single host and deploys with git push.
  tags:
  - PaaS
  - Docker
  - git
  verified: '2026-12-03'
- name: Cockpit
  url: https://cockpit-project.org/
  category: Self-host panels & deploy tools
  badge: web console for Linux
  description: 'A browser admin console for Linux servers: logs, storage, services, terminals.'
  tags:
  - server UI
  - Linux
  - admin
  verified: '2026-12-03'
- name: CasaOS
  url: https://casaos.zimaspace.com/
  category: Self-host panels & deploy tools
  badge: home server OS layer
  description: A friendly web UI and app store for running containers on your own box.
  tags:
  - home server
  - Docker
  - UI
  verified: '2026-12-03'
- name: 1Panel
  url: https://1panel.pro/
  category: Self-host panels & deploy tools
  badge: Linux server panel
  description: A web control panel for hosting sites and containers on Linux.
  tags:
  - panel
  - Linux
  - Docker
  verified: '2026-12-03'
- name: Webmin
  url: https://webmin.com/
  category: Self-host panels & deploy tools
  badge: classic web-based admin
  description: A long-running web-based system administration tool for Unix and Linux.
  tags:
  - admin
  - Linux
  - server UI
  verified: '2026-12-03'
- name: 'Docker docs: Get started'
  url: https://docs.docker.com/get-started/
  category: Self-host panels & deploy tools
  badge: official guide
  description: Install Docker, build an image and run a container. The base skill for every free VPS in this list.
  tags:
  - Docker
  - tutorial
  - containers
  verified: '2026-12-03'
- name: Docker Compose
  url: https://docs.docker.com/compose/
  category: Self-host panels & deploy tools
  badge: multi-container apps
  description: Define and run multi-container apps in one YAML file.
  tags:
  - Docker
  - YAML
  - stacks
  verified: '2026-12-03'
- name: Podman
  url: https://podman.io/
  category: Self-host panels & deploy tools
  badge: daemonless containers
  description: A daemonless container engine that can run rootless. A good fit for tiny VMs.
  tags:
  - containers
  - rootless
  - Linux
  verified: '2026-12-03'
- name: k3s
  url: https://docs.k3s.io/
  category: Self-host panels & deploy tools
  badge: light Kubernetes
  description: A lightweight, certified Kubernetes distribution that suits small VMs.
  tags:
  - Kubernetes
  - lightweight
  - edge
  verified: '2026-12-03'
- name: MicroK8s
  url: https://microk8s.io/
  category: Self-host panels & deploy tools
  badge: single-node Kubernetes
  description: Low-ops Kubernetes you can install on a single machine.
  tags:
  - Kubernetes
  - single node
  - Ubuntu
  verified: '2026-12-03'
- name: Nomad
  url: https://developer.hashicorp.com/nomad
  category: Self-host panels & deploy tools
  badge: workload scheduler
  description: A simple scheduler for containers and non-container jobs.
  tags:
  - scheduler
  - orchestration
  - HashiCorp
  verified: '2026-12-03'
- name: Caddy
  url: https://caddyserver.com/
  category: Self-host panels & deploy tools
  badge: automatic HTTPS web server
  description: A web server and reverse proxy that gets and renews TLS certificates by default.
  tags:
  - reverse proxy
  - HTTPS
  - web server
  verified: '2026-12-03'
- name: Nginx Proxy Manager
  url: https://nginxproxymanager.com/
  category: Self-host panels & deploy tools
  badge: proxy with a web UI
  description: Put hosts and SSL in front of your apps through a web interface.
  tags:
  - reverse proxy
  - SSL
  - UI
  verified: '2026-12-03'
- name: Traefik
  url: https://doc.traefik.io/traefik/
  category: Self-host panels & deploy tools
  badge: cloud-native proxy
  description: A reverse proxy and load balancer that discovers Docker and Kubernetes services.
  tags:
  - reverse proxy
  - Docker
  - routing
  verified: '2026-12-03'
- name: OpenTofu
  url: https://opentofu.org/
  category: Self-host panels & deploy tools
  badge: open source infrastructure as code
  description: A community-driven Terraform-compatible tool for provisioning cloud resources.
  tags:
  - IaC
  - Terraform
  - provisioning
  verified: '2026-12-03'
- name: Ansible
  url: https://docs.ansible.com/
  category: Self-host panels & deploy tools
  badge: configuration automation
  description: Automate setup of your servers over SSH with playbooks.
  tags:
  - automation
  - SSH
  - config
  verified: '2026-12-03'
- name: cloud-init
  url: https://cloudinit.readthedocs.io/
  category: Self-host panels & deploy tools
  badge: first-boot setup
  description: The standard way to script a new cloud VM's first boot.
  tags:
  - provisioning
  - Linux
  - VM
  verified: '2026-12-03'
- name: PM2
  url: https://pm2.keymetrics.io/
  category: Self-host panels & deploy tools
  badge: Node process manager
  description: Keep Node.js apps and bots alive with restarts and logs.
  tags:
  - process manager
  - Node.js
  - bots
  verified: '2026-12-03'
- name: Tailscale Personal
  url: https://tailscale.com/pricing
  category: Tunnels, VPN, DNS & TLS
  badge: free · unlimited devices · up to 6 users
  description: The Personal plan is free forever with unlimited user devices and up to 6 users. A private network between your laptop and free VMs without opening ports.
  tags:
  - VPN
  - mesh
  - free plan
  verified: '2026-12-03'
- name: NetBird
  url: https://netbird.io/pricing
  category: Tunnels, VPN, DNS & TLS
  badge: 'Free: up to 5 users · 100 machines'
  description: 'Cloud Free plan for individuals or small teams: up to 5 users and 100 machines, with P2P encrypted connections. Also self-hostable.'
  tags:
  - VPN
  - mesh
  - open source
  verified: '2026-12-03'
- name: ZeroTier
  url: https://www.zerotier.com/pricing/
  category: Tunnels, VPN, DNS & TLS
  badge: free plan
  description: Virtual networks across devices. A free plan is available; check the page for its current limits.
  tags:
  - VPN
  - virtual network
  - free plan
  verified: '2026-12-03'
- name: WireGuard
  url: https://www.wireguard.com/
  category: Tunnels, VPN, DNS & TLS
  badge: fast open source VPN
  description: A small, fast VPN protocol built into the Linux kernel. Quick start for connecting a free VM to your devices.
  tags:
  - VPN
  - Linux
  - open source
  verified: '2026-12-03'
- name: Headscale
  url: https://headscale.net/
  category: Tunnels, VPN, DNS & TLS
  badge: self-hosted Tailscale control server
  description: An open source, self-hosted implementation of the Tailscale control server.
  tags:
  - VPN
  - mesh
  - self-host
  verified: '2026-12-03'
- name: Cloudflare Free plan
  url: https://www.cloudflare.com/plans/free/
  category: Tunnels, VPN, DNS & TLS
  badge: DNS · CDN · DDoS basics
  description: 'Cloudflare''s Free plan is the usual front door for a free VM: DNS and proxying in front of your origin.'
  tags:
  - DNS
  - CDN
  - proxy
  verified: '2026-12-03'
- name: Cloudflare Tunnel
  url: https://developers.cloudflare.com/tunnel/
  category: Tunnels, VPN, DNS & TLS
  badge: no public IP needed
  description: Connect origin servers to Cloudflare through outbound tunnels so no public IP is required. Available on all plans.
  tags:
  - tunnel
  - zero trust
  - ingress
  verified: '2026-12-03'
- name: ngrok Free
  url: https://ngrok.com/pricing
  category: Tunnels, VPN, DNS & TLS
  badge: $5 one-time · 3 endpoints · 1 GB
  description: The Free plan lists $5 of one-time usage, up to 3 online endpoints, 1 GB of data transfer, 20k HTTP/S requests and an interstitial page.
  tags:
  - tunnel
  - webhooks
  - demo
  verified: '2026-12-03'
- name: localtunnel
  url: https://github.com/localtunnel/localtunnel
  category: Tunnels, VPN, DNS & TLS
  badge: open source tunnel
  description: Expose a local port to the internet with one command.
  tags:
  - tunnel
  - Node.js
  - open source
  verified: '2026-12-03'
- name: bore
  url: https://github.com/ekzhang/bore
  category: Tunnels, VPN, DNS & TLS
  badge: tiny Rust TCP tunnel
  description: A small TCP tunnel you can self-host on a free VM.
  tags:
  - tunnel
  - Rust
  - TCP
  verified: '2026-12-03'
- name: frp
  url: https://github.com/fatedier/frp
  category: Tunnels, VPN, DNS & TLS
  badge: reverse proxy for NAT
  description: Expose servers behind NAT or a firewall to the internet.
  tags:
  - tunnel
  - reverse proxy
  - NAT
  verified: '2026-12-03'
- name: rathole
  url: https://github.com/rapiz1/rathole
  category: Tunnels, VPN, DNS & TLS
  badge: lightweight NAT traversal
  description: A Rust reverse proxy for NAT traversal, in the same family as frp.
  tags:
  - tunnel
  - Rust
  - NAT
  verified: '2026-12-03'
- name: DuckDNS
  url: https://www.duckdns.org/
  category: Tunnels, VPN, DNS & TLS
  badge: free dynamic DNS
  description: Free subdomains that point to your IP.
  tags:
  - DNS
  - DDNS
  - free
  verified: '2026-12-03'
- name: FreeDNS
  url: https://freedns.afraid.org/
  category: Tunnels, VPN, DNS & TLS
  badge: free DNS hosting
  description: Free DNS hosting and shared subdomains.
  tags:
  - DNS
  - subdomains
  - free
  verified: '2026-12-03'
- name: Let's Encrypt
  url: https://letsencrypt.org/getting-started/
  category: Tunnels, VPN, DNS & TLS
  badge: free TLS certificates
  description: A free, automated certificate authority. Getting-started page covers ACME clients.
  tags:
  - TLS
  - HTTPS
  - ACME
  verified: '2026-12-03'
- name: sslip.io
  url: https://sslip.io/
  category: Tunnels, VPN, DNS & TLS
  badge: wildcard DNS for any IP
  description: A DNS service that maps hostnames containing an IP to that IP, handy for quick HTTPS tests.
  tags:
  - DNS
  - IP
  - testing
  verified: '2026-12-03'
- name: Uptime Kuma
  url: https://github.com/louislam/uptime-kuma
  category: Monitor, secure & manage
  badge: self-hosted monitoring
  description: An open source uptime monitor with notifications. Run it on a small VM.
  tags:
  - uptime
  - monitoring
  - self-host
  verified: '2026-12-03'
- name: Netdata
  url: https://www.netdata.cloud/pricing/
  category: Monitor, secure & manage
  badge: free community plan
  description: Real-time server metrics. The pricing page lists a free community plan.
  tags:
  - metrics
  - monitoring
  - agent
  verified: '2026-12-03'
- name: Beszel
  url: https://beszel.dev/
  category: Monitor, secure & manage
  badge: lightweight server monitor
  description: A small monitoring hub for servers and Docker stats.
  tags:
  - monitoring
  - Docker
  - lightweight
  verified: '2026-12-03'
- name: Healthchecks.io
  url: https://healthchecks.io/pricing/
  category: Monitor, secure & manage
  badge: 'Hobbyist: $0 · 20 jobs'
  description: The free Hobbyist plan monitors 20 cron jobs with 100 log entries per job.
  tags:
  - cron
  - monitoring
  - alerts
  verified: '2026-12-03'
- name: UptimeRobot
  url: https://uptimerobot.com/pricing/
  category: Monitor, secure & manage
  badge: free plan
  description: A hosted uptime monitor with a Free plan; paid plans add faster intervals.
  tags:
  - uptime
  - monitoring
  - alerts
  verified: '2026-12-03'
- name: Better Stack
  url: https://betterstack.com/pricing
  category: Monitor, secure & manage
  badge: free for personal use
  description: Uptime, logs and status pages. The pricing page says it is free for personal use.
  tags:
  - uptime
  - logs
  - status page
  verified: '2026-12-03'
- name: Grafana Cloud
  url: https://grafana.com/products/cloud/
  category: Monitor, secure & manage
  badge: free account
  description: Hosted dashboards and observability, with a free account to start.
  tags:
  - dashboards
  - metrics
  - observability
  verified: '2026-12-03'
- name: Fail2ban
  url: https://github.com/fail2ban/fail2ban
  category: Monitor, secure & manage
  badge: block brute-force logins
  description: Ban IPs that repeatedly fail SSH or other service logins.
  tags:
  - security
  - SSH
  - Linux
  verified: '2026-12-03'
- name: UFW
  url: https://wiki.ubuntu.com/UFW
  category: Monitor, secure & manage
  badge: simple Ubuntu firewall
  description: The Uncomplicated Firewall front end for iptables on Ubuntu.
  tags:
  - firewall
  - Ubuntu
  - security
  verified: '2026-12-03'
- name: OpenSSH manual
  url: https://www.openssh.com/manual.html
  category: Monitor, secure & manage
  badge: official SSH docs
  description: Man pages for ssh, sshd and key tools.
  tags:
  - SSH
  - reference
  - security
  verified: '2026-12-03'
- name: Termius
  url: https://termius.com/pricing
  category: Monitor, secure & manage
  badge: 'Starter: free SSH client'
  description: The Starter plan is free for commercial use and includes a local vault, SSH and SFTP, and port forwarding.
  tags:
  - SSH client
  - free plan
  - mobile
  verified: '2026-12-03'
- name: tmux
  url: https://github.com/tmux/tmux/wiki
  category: Monitor, secure & manage
  badge: persistent terminal sessions
  description: Keep sessions alive after you disconnect from your server.
  tags:
  - terminal
  - SSH
  - sessions
  verified: '2026-12-03'
- name: Mosh
  url: https://mosh.org/
  category: Monitor, secure & manage
  badge: SSH for flaky networks
  description: A remote terminal that survives roaming and sleep.
  tags:
  - SSH
  - mobile
  - terminal
  verified: '2026-12-03'
- name: 'Oracle: launch a Linux instance'
  url: https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/launchinginstance.htm
  category: Learn
  badge: official guide
  description: Step-by-step instance creation from Oracle's docs. Pair it with the Always Free limits above.
  tags:
  - tutorial
  - Oracle
  - VM
  verified: '2026-12-03'
- name: 'Google Compute Engine: create an instance'
  url: https://cloud.google.com/compute/docs/instances/create-start-instance
  category: Learn
  badge: official guide
  description: The official walkthrough for creating and starting a VM.
  tags:
  - tutorial
  - GCP
  - VM
  verified: '2026-12-03'
- name: AWS EC2 getting started
  url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html
  category: Learn
  badge: official guide
  description: The EC2 getting started tutorial from AWS.
  tags:
  - tutorial
  - AWS
  - VM
  verified: '2026-12-03'
- name: Ubuntu Server documentation
  url: https://documentation.ubuntu.com/server/
  category: Learn
  badge: official docs
  description: Canonical's docs for running Ubuntu Server.
  tags:
  - Ubuntu
  - docs
  - Linux
  verified: '2026-12-03'
- name: DigitalOcean tutorials
  url: https://www.digitalocean.com/community/tutorials
  category: Learn
  badge: free community tutorials
  description: A large library of how-tos for server setup, Docker, Nginx and more.
  tags:
  - tutorials
  - Linux
  - how-to
  verified: '2026-12-03'
- name: Linux Journey
  url: https://linuxjourney.com/
  category: Learn
  badge: free Linux course
  description: Interactive lessons from the command line to networking.
  tags:
  - Linux
  - course
  - beginner
  verified: '2026-12-03'
- name: The Linux Command Line
  url: https://linuxcommand.org/tlcl.php
  category: Learn
  badge: free book
  description: The free book on shell fundamentals.
  tags:
  - Linux
  - book
  - shell
  verified: '2026-12-03'
- name: Mozilla OpenSSH guidelines
  url: https://infosec.mozilla.org/guidelines/openssh
  category: Learn
  badge: hardening guide
  description: Recommended OpenSSH server settings from Mozilla's security team.
  tags:
  - SSH
  - hardening
  - security
  verified: '2026-12-03'
---

## How we picked

Every link goes to the provider's own official page, opened on 3 Dec 2026. We kept a limit only when the page stated it. Where a page gave no number, we said so instead of guessing. Descriptions are our own words.

## What "free" means here

- **Always-free** means no time limit, but it can still need a card to verify you (Oracle) or have reclaim rules.
- **Credits and trials** run out or expire. They are a way to test, not a way to host for years.
- **Free plans on app hosts** often sleep when idle, cap memory and wipe local disk.
- A badge such as "card needed" or "no card" reflects what the official page said at the time. Plans change.

## FAQ

### What is the best free VPS?
Oracle Cloud Always Free has the biggest listed always-free VM: Arm capacity equal to 2 OCPUs and 12 GB of memory, or up to two small AMD VMs. It needs a card for verification, and idle instances can be reclaimed. Google's e2-micro is smaller but simple.

### Which free hosts need no credit card?
Railway's Free plan says no credit card. Fly.io gives $1 without a card and $5 a month with one. Lightning AI says no card to start. Turso, CircleCI and Pipedream say no card is required on their free plans. Always verify at sign-up.

### Will my free server stay online?
Not always. Render spins down after 15 idle minutes, Railway services sleep after 5 to 10 minutes without outbound traffic, Koyeb scales to zero, InstaBox pauses after 30 idle minutes, and Oracle can reclaim idle VMs.

### Can I run a Discord or Telegram bot for free?
Yes, with limits. A small always-on VM (Oracle, Google), a sleeping app host, or a serverless function can run a bot. Pick based on whether it needs a long-lived connection.

### Is this every free server?
No. It is 133 hand-checked items. We left out offers whose official page failed to load or did not state what is free.
