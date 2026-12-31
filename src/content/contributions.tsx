import type { Contribution } from "./types";

export const contributions: Contribution[] = [
  {
    project: "JAX",
    repo: "jax-ml/jax",
    pr: 43814,
    merged: "Dec 31, 2026",
    description: (
      <>
        Fixed <code>jnp.linalg.vector_norm</code> to convert integers to floating point before
        squaring them, preventing integer overflow. Extended the NumPy comparison tests to cover
        signed and unsigned integers.
      </>
    ),
  },
  {
    project: "NVIDIA FLARE",
    repo: "NVIDIA/NVFlare",
    pr: 6193,
    merged: "Dec 31, 2026",
    description:
      "Fixed a bug in peer-to-peer training that disabled dropout and froze BatchNorm statistics. Loss evaluation now restores each layer’s previous mode.",
  },
  {
    project: "JAX",
    repo: "jax-ml/jax",
    pr: 43822,
    merged: "Dec 30, 2026",
    description: (
      <>
        Fixed silent gradient errors in <code>shard_map</code> by tracking how both inputs to{" "}
        <code>jnp.ldexp</code> vary across devices. Updated <code>jnp.frexp</code> to preserve
        the input’s sharding on the returned exponent.
      </>
    ),
  },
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
