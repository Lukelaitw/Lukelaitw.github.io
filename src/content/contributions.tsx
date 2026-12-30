import type { Contribution } from "./types";

export const contributions: Contribution[] = [
  {
    project: "NVIDIA SANA",
    repo: "NVlabs/Sana",
    pr: 642,
    merged: "Dec 26, 2026",
    description:
      "Fixed gradient accumulation in four training scripts so every microbatch contributes to the model update. Added regression tests for 1, 2, and 4 accumulation steps.",
  },
  {
    project: "JAX",
    repo: "jax-ml/jax",
    pr: 43740,
    merged: "Dec 24, 2026",
    description: (
      <>
        Fixed <code>jnp.any</code> and <code>jnp.all</code> so nonzero purely imaginary values
        like <code>1j</code> count as true. Added a regression test against NumPy.
      </>
    ),
  },
];
