
# Technical Architecture: Eyewitness Sketch Lab

This application demonstrates a complex multi-model pipeline leveraging the Google Gemini API to simulate a professional forensic sketching workflow, grounded in real-world data.

## The Forensic Pipeline

1.  **Suspect Retrieval (FBI National Directory API)**:
    *   **Live Data Sourcing**: Directly interfaces with the `api.fbi.gov` directory to fetch active cases across multiple classifications (Top Ten, Most Wanted Terrorists, etc.).
    *   **Biometric Record Retrieval**: Dynamically fetches official high-resolution photography and anatomical descriptors (hair, eyes, scars, height) from federal servers.
    *   **Contextual Sourcing**: Captures official URLs and grounding links to provide players with primary source verification on the results screen.

2.  **Witness Audit (`gemini-3-flash-preview`)**:
    *   Analyzes the player's text input or Live API transcriptions.
    *   Performs a "Forensic Realism" check to prevent non-human or nonsensical descriptions.
    *   Ensures safety compliance before passing data to the image generation model.

3.  **Forensic Rendering (`gemini-2.5-flash-image`)**:
    *   The "Forensic Artist" translating natural language testimony into 1K resolution charcoal sketches.
    *   Adheres to strict procedural standards: black and white, textured paper, high anatomical fidelity.

4.  **Biometric Evaluation (`gemini-3-flash-preview`)**:
    *   Conducts side-by-side computer vision analysis.
    *   Calculates a **Match Score** (structural facial geometry) and a **Witness Reliability Index (WRI)** (observational vocabulary and detail density).
    *   Extracts specific morphological similarities and discrepancies.

## UI/UX Innovations

*   **Memory Pressure Mechanic**: Controlled exposure (Glance Phase) mimics the cognitive load of a real-world witness.
*   **Signal Distortion Engine**: Procedural CSS/SVG shaders simulate degraded CCTV or archive footage.
*   **Live Interrogation**: Uses the **Gemini Live API** (`gemini-2.5-flash-native-audio`) for real-time voice-to-voice testimony gathering.

## Data Flow
```mermaid
graph TD
    A[Lobby: Difficulty Select] --> B[FBI National Directory API: Live Feed]
    B --> C[Countdown/Glance Phase: Memory Pressure]
    C --> D[Player: Live Interrogation or Manual Description]
    D --> E[Gemini 3 Flash: Input Validation & Realism Audit]
    E -->|Approved| F[Gemini 2.5 Flash Image: Forensic Rendering]
    F --> G[Comparison: Sketch vs Biometric Record]
    G --> H[Gemini 3 Flash: Biometric & Reliability Audit]
    H --> I[Result: WRI Score & Instructor Feedback]
```
