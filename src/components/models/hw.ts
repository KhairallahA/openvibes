/** Bits per weight of common GGUF quants, measured from real files (Dolphin 3.0 Llama 3.1 8B GGUF on Hugging Face). */
export const QUANTS = [
  { q: "Q2_K", bpw: 3.17, note: "smallest; noticeably dumber" },
  { q: "Q3_K_M", bpw: 4.0, note: "tight-memory fallback" },
  { q: "Q4_K_M", bpw: 4.9, note: "the default sweet spot" },
  { q: "Q5_K_M", bpw: 5.71, note: "a bit sharper" },
  { q: "Q6_K", bpw: 6.57, note: "near-lossless" },
  { q: "Q8_0", bpw: 8.51, note: "practically lossless" },
  { q: "F16", bpw: 16.01, note: "full precision" },
] as const;
export type QuantName = (typeof QUANTS)[number]["q"];

/**
 * Hardware presets. mem = memory a model can realistically use (GB): full VRAM on NVIDIA cards,
 * ~75% of unified memory on Apple Silicon (macOS default GPU limit), total minus OS on CPU-only boxes.
 * bw = published peak memory bandwidth (GB/s). Token speed is bounded by bw / bytes read per token.
 */
export const DEVICES = [
  { id: "phone", label: "Phone, 12 GB RAM", mem: 6, bw: 60, offload: 0 },
  { id: "cpu16", label: "Laptop, 16 GB RAM, no GPU", mem: 12, bw: 80, offload: 0 },
  { id: "air16", label: "MacBook Air M4, 16 GB", mem: 12, bw: 120, offload: 0 },
  { id: "pro24", label: "MacBook Pro M4 Pro, 24 GB", mem: 18, bw: 273, offload: 0 },
  { id: "pro48", label: "MacBook Pro M4 Pro, 48 GB", mem: 36, bw: 273, offload: 0 },
  { id: "max64", label: "MacBook Pro M4 Max, 64 GB", mem: 48, bw: 546, offload: 0 },
  { id: "max128", label: "MacBook Pro M4 Max, 128 GB", mem: 96, bw: 546, offload: 0 },
  { id: "ultra512", label: "Mac Studio M3 Ultra, 512 GB", mem: 384, bw: 819, offload: 0 },
  { id: "rtx3060", label: "RTX 3060 12 GB + 32 GB RAM", mem: 12, bw: 360, offload: 26 },
  { id: "rtx4060ti", label: "RTX 4060 Ti 16 GB + 32 GB RAM", mem: 16, bw: 288, offload: 26 },
  { id: "rtx3090", label: "RTX 3090 24 GB + 64 GB RAM", mem: 24, bw: 936, offload: 56 },
  { id: "rtx4090", label: "RTX 4090 24 GB + 64 GB RAM", mem: 24, bw: 1008, offload: 56 },
  { id: "rtx5090", label: "RTX 5090 32 GB + 64 GB RAM", mem: 32, bw: 1792, offload: 56 },
] as const;
export type Device = (typeof DEVICES)[number];
const SYS_RAM_BW = 80; // GB/s, dual-channel DDR5 (where offloaded layers live)

/** KV cache per token, estimated from Llama-3-style GQA models (8B: 128 KiB/token, 70B: 320 KiB/token). */
export function kvBytesPerToken(paramsB: number) {
  return 131072 * Math.pow(Math.max(0.5, paramsB) / 8, 0.43);
}

export function estimate({ params, active, bpw, ctx, kvQ8, dev }: { params: number; active?: number; bpw: number; ctx: number; kvQ8: boolean; dev?: Device }) {
  const weights = (params * 1e9 * bpw) / 8 / 1e9;
  const kv = (ctx * kvBytesPerToken(params) * (kvQ8 ? 0.5 : 1)) / 1e9;
  const overhead = 0.6;
  const total = weights + kv + overhead;
  if (!dev) return { weights, kv, overhead, total, verdict: "unknown" as const, tps: 0 };
  const perToken = ((active ?? params) * 1e9 * bpw) / 8 / 1e9; // GB read per generated token
  let verdict: "fits" | "offload" | "no";
  let tps: number;
  if (total <= dev.mem) {
    verdict = "fits";
    tps = (0.6 * dev.bw) / perToken;
  } else if (dev.offload > 0 && total <= dev.mem + dev.offload) {
    verdict = "offload";
    const gpuShare = Math.max(0, (dev.mem - kv - overhead) / weights);
    tps = 0.6 / ((perToken * gpuShare) / dev.bw + (perToken * (1 - gpuShare)) / SYS_RAM_BW);
  } else {
    verdict = "no";
    tps = 0;
  }
  return { weights, kv, overhead, total, verdict, tps };
}
