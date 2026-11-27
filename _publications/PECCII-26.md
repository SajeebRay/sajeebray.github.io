---
title: "GR-ACE Net: A Hybrid Graph-Attentional Framework with Global Relational Reasoning for Deepfake Forensics"
collection: publications
category: conferences
permalink: /publication/PECCII-26
excerpt: 'A hybrid graph-attentional deepfake detector combining an EfficientNet backbone, channel-spatial attention and graph-based relational reasoning, reaching 98.68% accuracy on OpenForensics and 98.67% on CIFAKE.'
date: 2026-08-27
venue: 'International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII), Pabna, Bangladesh'
paperurl: 'https://doi.org/10.1109/PECCII70991.2026.11661873'
citation: 'A. Islam, S. A. Oishi, M. M. Hasan, M. Mamun, M. A. Hossain, M. H. Mohona, M. A. Miya and S. K. Ray, "GR-ACE Net: A Hybrid Graph-Attentional Framework with Global Relational Reasoning for Deepfake Forensics," 2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII), Pabna, Bangladesh, 2026, doi: 10.1109/PECCII70991.2026.11661873.'
---

<div align="justify">
Deepfake synthesis techniques have reached a level of realism that challenges conventional forensic detection systems, particularly those relying solely on localized artifact analysis. Convolutional neural networks, while effective at identifying low-level inconsistencies, fail to capture higher-order structural dependencies that persist across manipulation methods, limiting cross-dataset generalization. We introduce GR-ACE Net, a hybrid graph-attentional framework that integrates an Efficient-Net backbone with channel-spatial attention refinement and an explicit graph-based reasoning module to model inter-feature relationships within deep representations, enabling structural coherence reasoning beyond artifact-centric learning. Experiments on the OpenForensics Wild validation set and augmented CIFAKE test set, two benchmarks with structurally distinct forgery mechanisms, yield classification accuracies of 98.68% and 98.67%, with AUC-ROC values of 99.88% and 99.92%, respectively. The Fake-class precision-recall gaps are 1.39 and 0.23 percentage points, respectively, reflecting particularly high recall on OpenForensics. These results are competitive with transformer-based detectors that depend on large-scale pre-training and full spatial self-attention, whereas GR-ACE Net operates without such requirements. These findings indicate that explicitly modeling global relational dependencies is a principled and scalable complement to artifact-centric feature extraction for deepfake forensics.
</div>

**Keywords:** Deepfake detection; Graph reasoning; Attention mechanisms; EfficientNet; Multimedia forensics
