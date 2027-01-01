import type { Contribution } from "./types";

export const contributions: Contribution[] = [
  {
    project: "JAX",
    repo: "jax-ml/jax",
    prs: [
      { number: 43814, merged: "2026-12-31" },
      { number: 43822, merged: "2026-12-30" },
      { number: 43740, merged: "2026-12-24" },
    ],
    description: (
      <>
        Fixed integer overflow in <code>jnp.linalg.vector_norm</code> and incorrect gradients in{" "}
        <code>shard_map</code>. Corrected how <code>jnp.any</code> and <code>jnp.all</code> handle
        purely imaginary numbers.
      </>
    ),
  },
  {
    project: "NVIDIA FLARE",
    repo: "NVIDIA/NVFlare",
    prs: [{ number: 6193, merged: "2026-12-31" }],
    description:
      "Fixed a bug in peer-to-peer training that disabled dropout and froze BatchNorm statistics. Loss evaluation now restores each layer’s previous mode.",
  },
  {
    project: "NVIDIA SANA",
    repo: "NVlabs/Sana",
    prs: [{ number: 642, merged: "2026-12-26" }],
    description:
      "Fixed gradient accumulation in four training scripts so every microbatch contributes to the model update. Added regression tests for 1, 2, and 4 accumulation steps.",
  },
];
