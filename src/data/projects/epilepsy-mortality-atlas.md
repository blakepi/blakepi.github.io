---
title: "Suppression-Aware Epilepsy Mortality Atlas"
description: "Constrained Bayesian analysis of county-level epilepsy and status epilepticus mortality in the United States, 2019–2024."
status: "public research release"
technologies: [Python, Bayesian inference, HPC, Public health]
repository: "https://github.com/blakepi/epilepsy-status-mortality-suppression-atlas-2019-2024"
featured: true
---

A reproducible analysis of geographic variation in epilepsy- and status epilepticus-related mortality using public aggregate CDC WONDER data.

## Scientific boundary

Many county-level cells are suppressed. The model treats those values as constrained latent counts and propagates uncertainty; it does not claim to recover the hidden counts or estimate person-level risk.

## What the release contains

- constrained negative-binomial modeling code;
- eight-chain high-performance-computing production results;
- convergence and effective-sample-size diagnostics;
- invariant checks across saved latent-count draws;
- derived tables, figures, manuscript text, and provenance records.

The release is archived on Zenodo under concept DOI [10.5281/zenodo.20691622](https://doi.org/10.5281/zenodo.20691622).
