---
title: "Suppression-Aware Epilepsy Mortality Atlas"
description: "Bayesian analysis of county-level epilepsy and status epilepticus mortality in the United States, 2019–2024."
status: "public repository"
technologies: [Python, Bayesian inference, HPC, Public health]
repository: "https://github.com/blakepi/epilepsy-status-mortality-suppression-atlas-2019-2024"
featured: true
---

A county-level analysis of epilepsy and status epilepticus mortality using public CDC WONDER data.

## Methods

Many county-level cells are suppressed. The model treats them as constrained latent counts and includes that uncertainty in the estimates. It does not recover the suppressed values or estimate individual risk.

## Repository contents

- Constrained negative-binomial modeling code
- Eight-chain high-performance computing results
- Convergence and effective sample size diagnostics
- Checks on saved latent-count draws
- Tables, figures, manuscript files, and provenance records

The release is archived on Zenodo under concept DOI [10.5281/zenodo.20691622](https://doi.org/10.5281/zenodo.20691622).
