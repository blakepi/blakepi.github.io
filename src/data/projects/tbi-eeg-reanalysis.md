---
title: "Leakage-Safe TBI EEG Reanalysis"
description: "OpenNeuro reanalysis of candidate EEG biomarkers after mild traumatic brain injury."
status: "analysis repository"
technologies: [Python, EEG, OpenNeuro, Reproducibility]
repository: "https://github.com/blakepi/openneuro-tbi-eeg-biomarker-reanalysis"
featured: true
---

This project reanalyzes candidate EEG features after mild traumatic brain injury using a fixed analysis plan and subject-level cross-validation.

## Main result

The primary analysis did not identify a robust EEG feature. Confidence intervals included zero, Elastic Net retained no EEG feature for the primary outcome, and out-of-fold performance was negative.

## Repository contents

The repository includes the analysis plan, derived features, model coefficients, cross-validation folds, figures, and manuscript files. Raw EEG remains available through OpenNeuro and is not redistributed.

The release is archived on Zenodo under DOI [10.5281/zenodo.20682573](https://doi.org/10.5281/zenodo.20682573).
