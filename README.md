# Eyewitness Sketch Lab

**Eyewitness Sketch Lab** is a high-fidelity **Witness Reliability Validator** designed to rigorously audit and certify the capability of a witness to correctly describe a suspect. By leveraging the multi-modal reasoning of **Google Gemini 3 and 2.5 series models**, the system creates a high-stakes biometric simulation. It challenges users to recall intricate anatomical details from degraded footage and validates their testimony against official federal records to calculate a definitive **Witness Reliability Index (WRI)**.

### Try it on google AI studio  https://aistudio.google.com/apps/drive/1fEDQXZKKNWZm8jinh6SpG-MU7yhxaz9p?showAssistant=true&showPreview=true&fullscreenApplet=true

## 🔍 The Experience

1.  **Biometric Briefing**: Access real-time fugitive data sourced directly from the **FBI National Wanted Directory**.
2.  **Federal Archive Integration**: The system dynamically fetches active cases, ensuring you are training on actual high-stakes subjects currently in the federal registry.
3.  **Surveillance Interference**: Experience randomized visual distortions (Night Vision Failure, Mosaic Interference, Overexposure) that simulate the challenges of real-world CCTV.
4.  **Live Interrogation**: Speak directly to a forensic agent via the **Gemini Live API**. Provide natural testimony and receive a "SUMMARY:" of your observations.
5.  **Biometric Audit**: Compare your generated sketch against the official record. Receive a **Witness Reliability Index (WRI)** score—a clinical metric of your capability to provide actionable forensic data.

## 🤖 Gemini API Integration

This project utilizes a state-of-the-art multi-model pipeline:

*   **Gemini 3 Flash**: The "Audit Engine." Performs computer vision comparisons and multimodal analysis to grade witness performance, calculate reliability metrics, and ensure input safety.
*   **Gemini 2.5 Flash Image**: The "Forensic Artist." Renders professional-grade charcoal sketches from natural language descriptions.
*   **Gemini 2.5 Flash Native Audio (Live API)**: Powers the real-time "Interrogation" system with human-like voice-to-voice interaction.

## 🚀 Key Features

*   **FBI API Integration**: Dynamically queries live federal directories to populate training scenarios with real-world fugitives.
*   **Procedural Distortion Engine**: 10+ randomized visual effects mimicking degraded forensic archives.
*   **Voice Interrogation**: Natural language voice interaction for hands-free testimony via the Live API.
*   **WRI Analytics**: Advanced scoring that evaluates your cognitive retention and forensic vocabulary using Gemini 3 Flash.
*   **Evidence Vault**: A persistent archive (LocalStorage) of all successfully reconstructed profiles.

## 🛠️ Tech Stack

*   **Logic**: React 19, TypeScript.
*   **AI**: `@google/genai` (Flash, Image, Live Modalities).
*   **Data**: FBI Wanted API Integration.
*   **Audio**: Web Audio API for procedural sound synthesis and PCM streaming.
*   **Visuals**: Tailwind CSS & SVG procedural shaders.


---
*Note: This application is a simulation intended for educational and cognitive training purposes using publicly available federal data.*
