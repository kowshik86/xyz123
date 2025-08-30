# Design - Data & AI for Pothole detection

## Data Collection

TODO(Pranavi1110): Fill this section based on your analysis.

**Primary Data Source**

Dataset Name: Custom Pothole Detection Dataset (Captured by Project Team)
Source: Images collected manually using smartphones/dashcams across different road locations.
Type: Binary Image Classification (Computer Vision – Potholes vs Normal Roads)
Format: JPEG/PNG images with associated GPS metadata (location tags embedded during capture).

**Additional Data Collection Strategies**
•Crowdsourcing: Mobile app feature to allow citizens to upload pothole images along with GPS coordinates.
•Government & Municipal Records: Road maintenance archives containing pothole photographs and repair logs.
•On-Vehicle Cameras: Dashcam/IoT-based continuous road scanning for real-time data capture.
•Drone Surveillance: Aerial road scans for large-scale detection.

**Data Collection Challenges**
•Limited size of existing datasets (risk of overfitting).
•Variation in image resolution and quality.
•Different lighting conditions, angles, and road textures.
•Absence of metadata (time, location, severity).
•Potential mislabeling in public datasets.

## Sample dataset

TODO(ShashankVinnakota): Fill this section based on your analysis.
## Dataset Collection

Collected dataset of 25 images with geo - location

## Py code to call the prebuilt/pretrained AI API - Data & AI

Work Done
Integrated Roboflow Inference API using InferenceHTTPClient.
Loaded a sample road image from images/.
Sent the image to a pretrained pothole detection model (pothole-detection-bqu6s-dwjbo/1).
Parsed API predictions (class, confidence, bounding box).
Drew bounding boxes + labels on the image using OpenCV.
Saved the annotated output in a results/ folder with a unique timestamp.

## Analyze and compute accuracy (precision, recall and other AI/ML evaluation params) from using the pre-trained APIs evaluation using the manually labeled data set.

This section documents the evaluation of the pothole detection model's performance on a sample dataset of 25 images. The evaluation was conducted by comparing the predictions from a pre-trained Roboflow model against a manually verified ground truth for each image

True Positives (TP): 8
False Positives (FP): 2
False Negatives (FN): 4
True Negatives (TN): 11

--- Final Metrics ---
Accuracy:  0.76
Precision: 0.80
Recall:    0.67
## Generic chatbots
THE SAMPLE DATASET I USED IS:https://github.com/vnr-ibt-july-2025/potholemapper/tree/main/data-ai/Potholes%20final%20dataset

GENERIC CHATBOTS I USED ARE: CHATGPT,GEMINI,PERPLEXITY,META

1.I ASKED CHATGPT TO DETECT THE POTHOLE:
It could say whether the pothole is present or not but couldnot mark it properly as shown in the below image.
<img width="1280" height="912" alt="image" src="https://github.com/user-attachments/assets/71e65e21-c5fb-4c43-ae4b-968cfe771e2c" />

2.I ASKED GEMINI THE SAME THING:
It couldnot even detect properly whether the image has pothole or not and when I ask to mark the pothole,
it creates its own image with pothole and marked as shown.
<img width="512" height="291" alt="image" src="https://github.com/user-attachments/assets/22c260a1-3320-4d6a-83a1-241882413a59" />

3.I ASKED PERPLEXITY THE SAME THING:
It identifies clearly and gave summary whether the pothole is present or not very properly but when i ask to mark potholes,the same thing it does it creates a new image with pothole and mark there and give that image as shown.
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/c9588ae6-7902-4fba-8ac5-7417a5f00c7f" />

4.I ASKED META AI THE SAME THING:
It could give the description whether the pothole is present or not but it couldnot mark the pothole present.It says "I'm a large language model, I don't have the capability to directly edit or mark the image. However, I can describe it to you."

CONCLUSION:
So this is my analysis and I can conclude that any generic chatbot couldnot properly mark the pothole but identified whether the pothole is present or not!

**ISSUE ID: #32**

**WEEK-2**
| S.No | Image | Pothole Found | Number of Potholes |
|------|-------|---------------|---------------------|
| 1 | <img src="Potholes%20final%20dataset/1.jpg" width="180"/> | No | 0 |
| 2 | <img src="Potholes%20final%20dataset/2.jpg" width="180"/> | Yes  | 1 |
| 3 | <img src="Potholes%20final%20dataset/3.jpg" width="180"/> | No | 0 |
| 4 | <img src="Potholes%20final%20dataset/4.jpg" width="180"/> | No | 0 |
| 5 | <img src="Potholes%20final%20dataset/5.jpg" width="180"/> | No | 0 |
| 6 | <img src="Potholes%20final%20dataset/6.jpg" width="180"/> | No | 0 |
| 7 | <img src="Potholes%20final%20dataset/7.jpg" width="180"/> | No | 0 |
| 8 | <img src="Potholes%20final%20dataset/8.jpg" width="180"/> | No | 0 |
| 9 | <img src="Potholes%20final%20dataset/9.jpg" width="180"/> | Yes | 1 |
| 10 | <img src="Potholes%20final%20dataset/10.jpg" width="180"/> | No | 0 |
| 11 | <img src="Potholes%20final%20dataset/11.jpg" width="180"/> | No | 0 |
| 12 | <img src="Potholes%20final%20dataset/12.jpg" width="180"/> | Yes | 2 |
| 13 | <img src="Potholes%20final%20dataset/13.jpg" width="180"/> | Yes | 1 |
| 14 | <img src="Potholes%20final%20dataset/14.jpg" width="180"/> | Yes | 1 |
| 15 | <img src="Potholes%20final%20dataset/15.jpg" width="180"/> | Yes | 2 |
| 16 | <img src="Potholes%20final%20dataset/16.jpg" width="180"/> | No | 0 |
| 17 | <img src="Potholes%20final%20dataset/17.jpg" width="180"/> | Yes | 1 |
| 18 | <img src="Potholes%20final%20dataset/18.jpg" width="180"/> | Yes | 1 |
| 19 | <img src="Potholes%20final%20dataset/19.jpg" width="180"/> | Yes | 2 |
| 20 | <img src="Potholes%20final%20dataset/20.jpg" width="180"/> | Yes | 2 |
| 21 | <img src="Potholes%20final%20dataset/21.jpg" width="180"/> | Yes | 1 |
| 22 | <img src="Potholes%20final%20dataset/22.jpg" width="180"/> | Yes | 3 |
| 23 | <img src="Potholes%20final%20dataset/23.jpg" width="180"/> | No | 0 |
| 24 | <img src="Potholes%20final%20dataset/24.jpg" width="180"/> | No | 0 |
| 25 | <img src="Potholes%20final%20dataset/25.jpg" width="180"/> | No | 0 |



TODO(architha-196): Fill this section based on your analysis.

## Generic Chatbot Performance Analysis for Pothole Detection

## Executive Summary

The evaluation of four chatbots for pothole detection is complete. **Gemini and Perplexity are the top performers** with identical, high accuracy. Copilot shows moderate performance but is prone to false positives, while ChatGPT's performance was the lowest and is not recommended for this task.

---

## Performance Metrics Overview

A comparative analysis was conducted using a manually labeled dataset of 25 samples. The key performance metrics are summarized below.

| Chatbot | Accuracy | Precision | Recall | True Positives | True Negatives | False Positives | False Negatives |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 🥇 **Gemini** | **88.0%** | **84.6%** | **91.7%** | 11 | 11 | 2 | 1 |
| 🥇 **Perplexity**| **88.0%** | **84.6%** | **91.7%** | 11 | 11 | 2 | 1 |
| 🥈 **Copilot** | 60.0% | 56.3% | 75.0% | 9 | 6 | 7 | 3 |
| 🥉 **ChatGPT** | 56.0% | 54.5% | 50.0% | 6 | 8 | 5 | 6 |



---
[Total Metrics](https://docs.google.com/spreadsheets/d/1_JlfQ6gHS65C_Jl_q98kOKG3r-65FTVPf1XHzSsUf5I/edit?usp=sharing) can be found here.

## Key Takeaways

### 🥇 Top Tier: Gemini & Perplexity
- Both models achieved an outstanding **91.7% recall**, meaning they successfully identified almost all of the actual potholes.
- Their high **precision (84.6%)** and **accuracy (88%)** show they are highly reliable and do not frequently generate false alarms.
- These models are balanced and effective for this specific detection task.

### 🥈 Mid Tier: Copilot
- Copilot has a decent **recall of 75%**, successfully identifying 9 out of 12 potholes.
- However, its **precision is low (56.3%)** due to a high number of **false positives (7)**. This indicates the model often identifies potholes where none exist.

### 🥉 Low Tier: ChatGPT
- ChatGPT's performance was inadequate across all metrics.
- The most critical issue is its **recall of only 50%**, meaning it **failed to detect half of the real potholes**.
- Its low precision and overall accuracy make it unsuitable for this use case.

---

## Conclusion & Recommendation

Based on this analysis, the recommendation is to proceed with either **Gemini or Perplexity** for the pothole detection task. Both have demonstrated superior and reliable performance. Copilot can be considered a backup but with the caveat of a high false positive rate. ChatGPT should not be used.



## Pre-built APIs

## 🚧 Recommended APIs for Pothole Detection Prototype

### **High Priority**
1. **Roboflow YOLOv8 API** – Fastest option for building a working pothole detection model.  
   *Add-on:* Can also use **Google Gemini API** or **OpenAI Vision API** for detection and classification as a secondary or hybrid approach.  
2. **Expo Location API** – Tags pothole coordinates in the mobile app.  
3. **Google Maps SDK** – Displays detected potholes in both the app and dashboard.  

### **Medium Priority**
4. **Firebase Firestore + Storage** – Simple backend to store pothole data and images/videos.  
5. **Firebase Auth** – Enables commuter/engineer login with role-based UI.  
6. **Firebase Cloud Messaging (FCM)** – Sends updates on pothole resolution to users.  


## Vision Algorithms
TODO(Raavi-Havish): Fill this section based on your analysis.

YOLO (You Only Look Once) is a real-time object detection algorithm that uses a single neural network to simultaneously predict bounding boxes and class probabilities from full images.
Google Cloud Vision API – uses convolutional neural networks (CNNs) for image classification, object detection, and OCR.
Amazon Rekognition – employs deep learning models, mainly region-based CNNs (R-CNN variants), for face detection, object recognition, and video analysis.
Microsoft Azure Computer Vision – combines CNNs and transformer-based vision models for tagging, scene understanding, and OCR.
Clarifai API – utilizes CNNs and custom embedding models for visual search, detection, and classification tasks. Expo location api uses Uses mobile device’s native GPS + accelerometer sensors, wrapped via React Native’s expo-location module.Google maps sdk,firebase firestore+storage uses no specific algorithm.FCM uses no ai,uses pub or sub notification mechanism.Firebase Auth uses Uses OAuth2.0, Secure Token Authentication (JWT) internally.

These APIs implement deep learning architectures such as CNNs, R-CNN variants, and transformer-based vision models to analyze images. The process generally involves feature extraction, object localization, and classification to provide insights from visual data. The analysis ensures accurate detection, categorization, and description of visual elements for integration into applications.

## Pre-built api to be used
Roboflow is being used, we have chosen it based on the fact that it has large dataset on potholes and the pre-trained model is giving good results.

## Giving the api to web-cloud team
Configured the roboflow and updated the web and cloud team.

## Privacy

The PotHoleMapper system handles sensitive data such as GPS location, road videos, and usage metadata.  
Protecting this data is critical to maintain user trust, comply with laws, and ensure ethical use.

### 1. Potential Privacy Issues
1. **Location Tracking**
   - GPS data can reveal a person’s home, workplace, and travel patterns.
2. **Accidental Capture of Personal Information**
   - Videos may include faces, license plates, or private property without consent.
3. **Unsecured Data Storage**
   - If data is stored without encryption, it can be stolen or misused.
4. **Unauthorized Access**
   - Weak permissions may allow unintended people to view or copy sensitive data.
5. **Long-Term Data Retention**
   - Keeping raw media indefinitely increases the risk of future leaks.

### 2. Mitigation Strategies
- **Minimize Data Collection**
  - Gather only the data needed for pothole detection.
- **Anonymization**
  - Blur faces, license plates, and private property in videos before storing.
- **Location Generalization**
  - Round GPS coordinates unless exact precision is necessary for repairs.
- **Secure Storage**
  - Encrypt data in transit (HTTPS/TLS) and at rest (AES-256).
- **User Consent**
  - Ask for clear permission before enabling camera and GPS features.
- **Data Retention Policy**
  - Delete or anonymize raw data after processing; keep only non-identifiable summaries.
- **Access Logging**
  - Keep logs of who accesses data to detect and stop misuse.

---

## Piracy / Threats

In addition to privacy, we must protect our intellectual property (datasets, models, source code) from unauthorized use or theft.

### 1. Potential Piracy / Threat Issues
1. **Dataset Piracy**
   - Pothole image datasets could be copied and reused without permission.
2. **Model Piracy**
   - Trained AI models (.pt, .tflite) might be stolen or sold.
3. **API Misuse**
   - Public APIs could be spammed or exploited by bots.
4. **Source Code Piracy**
   - Code on GitHub could be copied without credit.
5. **Mobile App Cloning**
   - Someone could clone the app and reupload it under a different name.

### 2. Mitigation Strategies
- **Dataset Protection**
  - License under Creative Commons (CC BY-NC-SA), watermark, share only samples.
- **Model Protection**
  - Obfuscate or encrypt model files, deploy models on secure servers instead of shipping locally.
- **API Security**
  - Require API keys, apply rate limiting, monitor usage logs, and use OAuth.
- **Source Code Protection**
  - Add an open-source license, include copyright headers, keep repo private before release.
- **App Protection**
  - Use ProGuard for code obfuscation, sign APKs with secure keys, monitor Play Store for clones.

