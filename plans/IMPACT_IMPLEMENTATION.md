# Implementation Plan: Forensic Cognitive Training & Reliability Scoring

To elevate the **Potential Impact** of the application, we are transitioning from a simple game to a **Forensic Cognitive Trainer**. This involves re-branding the interface and implementing a sophisticated psychological metric for witness performance.

## 1. Educational Re-branding (Cognitive Trainer FCT-1)
The UI will be updated to reflect a professional training environment used by law enforcement students.
- **Terminology**: Shift from "Start Game" to "Commence Training Module."
- **Institutional Aesthetic**: Use more clinical language and add "Forensic Observation Tips" during the description phase to educate the user on what to look for (asymmetry, specific features).
- **Mission-Driven**: Frame each session as a "Scenario" rather than a "Round."

## 2. Witness Reliability Score (WRI - Witness Reliability Index)
We will leverage Gemini 3 Flash to calculate a "Reliability Score" separate from the "Similarity Score."
- **Criteria**:
    - **Detail Density**: Does the witness use specific anatomical terms (e.g., "philtrum," "mandible") or vague ones?
    - **Confidence Analysis**: Does the description use hesitant language ("maybe," "I think") vs. definitive language?
    - **Contradiction Detection**: Does the description conflict with the actual biometric data?
    - **Retention Rate**: How many key features (Eyes, Nose, Mouth, Hair, Skin) were successfully recalled?

## 3. Post-Action Review (PAR)
The results screen will now include a professional "Post-Action Review" section.
- **Biometric Audit**: The existing similarity score.
- **Reliability Meter**: A new visual gauge for the WRI.
- **Instructor Feedback**: Personalized tips on how to improve observation skills for future scenarios.

## 4. Technical Implementation
- **Evaluation Service**: Update the Gemini prompt to analyze the *text description* against the *original photo* specifically for observational accuracy and vocabulary.
- **Types**: Extend `EvaluationResult` to include `reliabilityScore` and `instructorTips`.
- **UI Components**: Add a new `ReliabilityMeter` component to the `ResultPage`.