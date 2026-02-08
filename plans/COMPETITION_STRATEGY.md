
# Gemini 3 Hackathon: Winning Strategy & Roadmap

This document outlines the strategic roadmap for **Eyewitness Sketch Lab (ESL-1)** to secure a top position in the [Gemini 3 Hackathon](https://gemini3.devpost.com/rules).

## 1. Judging Criteria Alignment

### A. Technical Execution (40%) - *Current Status: Exceptional*
*   **Multi-Model Pipeline**: Integration of three distinct model classes:
    *   **Gemini 3 Flash**: High-speed multimodal vision comparison and safety auditing.
    *   **Gemini 2.5 Flash Image**: High-fidelity forensic rendering.
    *   **Gemini 2.5 Flash Native Audio**: Real-time voice-to-voice interrogation via the **Live API**.
*   **External Data Integration**: Direct pipeline to the **FBI National Wanted Directory API**, grounding the AI-generated content in real-world facts.
*   **Code Quality**: Modern React 19 architecture with procedural Web Audio synthesis and advanced CSS/SVG distortion shaders.

### B. Innovation / Wow Factor (30%) - *Current Status: High*
*   **Live Interrogation**: The voice-to-voice interaction isn't just a gimmick; it uses the Live API to extract structured "SUMMARY:" testimony from natural conversation.
*   **Distortion Engine**: Procedural shaders that degrade the visual quality of FBI biometric data, forcing the user to focus on specific facial geometry rather than casual recognition.

### C. Potential Impact (20%) - *Current Status: High*
*   **WRI (Witness Reliability Index)**: Unlike simple games, we implement a psychological metric. By analyzing description density and contradiction detection via Gemini 3 Flash, we provide a tool that trains the user's brain for better forensic observation.
*   **Educational Framing**: The "Instructor Tips" system provides actionable advice (e.g., focusing on the "T-Zone"), turning the game into a legitimate training simulator for criminal justice enthusiasts.

### D. Presentation / Demo (10%) - *Current Status: Complete*
*   **Architecture Documentation**: `ARCHITECTURE.md` provides a clear Mermaid-based visualization of our multi-stage pipeline.
*   **Identity & Branding**: Rebranded from clinical "Cognitive Trainer" to the more approachable and punchy "Eyewitness Sketch Lab."

---

## 2. Updated Roadmap (Final Sprint)

1.  [x] **Live API Integration**: Complete. Real-time voice interrogation is operational.
2.  [x] **FBI API Integration**: Complete. Real-time sourcing of fugitives from federal databases.
3.  [ ] **Veo Surveillance Clips**: Implement a "CCTV Feed" mode for Hard/Extreme difficulties using Veo to generate motion-blurred clips of suspects.
4.  [x] **Reliability Analytics**: Complete. Gemini 3 Flash now calculates WRI scores based on description accuracy.
5.  [x] **Vault Persistence**: Complete. Successful captures are archived in LocalStorage for the user's permanent record.

## 3. Tech Stack Deep-Dive
*   **Vision & Audit**: `gemini-3-flash-preview`
*   **Image Synthesis**: `gemini-2.5-flash-image`
*   **Real-time Interaction**: `gemini-2.5-flash-native-audio-preview-12-2025` (Live API)
*   **Motion Synthesis (Planned)**: `veo-3.1-fast-generate-preview`
