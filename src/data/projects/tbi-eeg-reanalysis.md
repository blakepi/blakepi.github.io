---
title: "Leakage-Safe TBI EEG Reanalysis"
description: "An internally locked OpenNeuro reanalysis and replication-feasibility study of candidate EEG biomarkers after mild traumatic brain injury."
status: "reviewer-facing release"
technologies: [Python, EEG, OpenNeuro, Reproducibility]
repository: "https://github.com/blakepi/openneuro-tbi-eeg-biomarker-reanalysis"
featured: true
---

A reproducible, leakage-aware analysis of candidate EEG features after mild traumatic brain injury, built around a frozen analysis plan and subject-level cross-validation folds.

## Main result

The primary analysis did not identify a robust EEG-feature signal: confidence intervals included zero, Elastic Net retained no EEG feature for the primary outcome, and out-of-fold performance was negative. The repository preserves those null-leaning results rather than reframing them as a positive biomarker finding.

## Reviewer-facing materials

The public package includes locked decisions, derived features, model coefficients, frozen folds, figures, replication-feasibility evidence, and manuscript materials. Raw EEG remains available through OpenNeuro and is not redistributed.

The release is archived on Zenodo under DOI [10.5281/zenodo.20682573](https://doi.org/10.5281/zenodo.20682573).
