---
title: "Post-COVID EEG Reproducibility"
description: "A metadata-first OpenNeuro project testing whether interpretable post-COVID EEG signatures can be compared across public datasets."
status: "active staged analysis"
technologies: [Python, EEG, BIDS, OpenNeuro]
repository: "https://github.com/blakepi/postcovid-eeg-openneuro-reanalysis"
featured: false
---

A staged reproducibility project assessing whether planned post-COVID EEG signals can be compared across OpenNeuro datasets `ds007823` and `ds007605`.

The workflow separates metadata verification, raw-data access, preprocessing, quality control, feature extraction, statistical review, and cross-dataset interpretation into explicit phases. Each phase has bounded claims and stop rules.

Raw data are not redistributed. Dataset labels, task availability, symptom measures, and harmonization decisions must be verified from source metadata before downstream comparisons are unlocked.
