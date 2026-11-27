---
title: "Comparative Evaluation of CNN Backbones with Explainable AI for Multi-Class Chest X-Ray Classification"
collection: publications
category: conferences
permalink: /publication/QPAIN-26-ChestXray
excerpt: 'A fair comparison of ResNet-50, DenseNet-121 and EfficientNet-B4 for five-class chest X-ray classification; an EfficientNet-B4 + MLP head reaches 98.23% accuracy, with Grad-CAM explanations.'
date: 2026-06-11
venue: 'IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN), Chattogram, Bangladesh'
paperurl: 'https://doi.org/10.1109/QPAIN69676.2026.11546150'
citation: 'S. S. M. Pranto, M. O. Faruk, Alamin, S. K. Ray, M. K. Saha and M. A. Miya, "Comparative Evaluation of CNN Backbones with Explainable AI for Multi-Class Chest X-Ray Classification," 2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN), Chattogram, Bangladesh, 2026, doi: 10.1109/QPAIN69676.2026.11546150.'
---

<div align="justify">
Accurate multi-class diagnosis of chest diseases from X-ray images is critical for effective clinical screening, particularly in resource-limited healthcare settings. While deep convolutional neural networks (CNNs) have demonstrated strong performance in chest X-ray analysis, many existing studies rely on a single backbone architecture and offer limited comparative evaluation or interpretability. In this work, we present a comprehensive framework for five-class chest X-ray classification, incorporating a fair comparison of widely used CNN backbones, including ResNet-50, DenseNet-121, and EfficientNet-B4, under identical training and evaluation settings. To enhance performance, EfficientNet-B4 is augmented with a lightweight multilayer perceptron (MLP) classification head with dropout regularization. Experimental results on an unseen test set show that the proposed model consistently outperforms the other backbones across macro-averaged accuracy, F1-score, and AUC metrics. On a strictly unseen test set, the proposed EfficientNet-B4 model achieves the highest overall accuracy of 98.23 %, together with superior macro-averaged precision (0.975), recall (0.973), F1-score (0.974), and AUC (0.9988) compared to the other backbones. Model interpretability is further strengthened through the application of Gradient-weighted Class Activation Mapping (Grad-CAM), which visualizes disease-specific regions of interest and emphasizes clinically meaningful features contributing to the classification decisions. The results demonstrate improved robustness, generalization, and interpretability, indicating the potential of the proposed framework for reliable multi-class chest X-ray screening.
</div>

**Keywords:** Chest X-ray classification; EfficientNet-B4; Multi-class lung disease classification; Explainable AI; Grad-CAM; Transfer learning
