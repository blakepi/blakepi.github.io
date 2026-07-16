---
title: "SPINE: Load-Normalized Divider Residuals"
description: "A compartmental-modeling analysis of the limits of a scalar spine-neck isolation coordinate."
status: "submission release"
technologies: [Python, Computational neuroscience, Biophysics, Validation]
repository: "https://github.com/blakepi/spine-divider-residuals"
featured: true
---

This project asks a narrow mechanistic question: when does the ratio of spine-neck resistance to downstream dendritic input resistance predict local electrical isolation, and when is that scalar insufficient?

## Approach

The analysis compares the classical DC voltage-divider expectation with transient conductance-based simulations. It tests residual dependence on component resistances, synaptic conductance scale, active state, downstream filtering, and measurement uncertainty.

## Validation

The passive baseline was cross-checked against an independently assembled direct-matrix benchmark and analytic DC limits. Scoped Brian2-hosted checks provide an additional implementation control without being presented as comprehensive biological validation.

The submission release is archived on Zenodo under DOI [10.5281/zenodo.20672333](https://doi.org/10.5281/zenodo.20672333).
