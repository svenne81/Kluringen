# Testregler för Stora Mysterier

Varje fixad bugg får ett regressionstest i samma commit. Deploya bara när verify, e2e och smoke är gröna.

Regressionstester för tidigare och dagens buggar finns bland annat i:
- tests/regression-fixed-bugs.test.ts
- tests/stage-answer-gating.test.ts
- tests/clock-line-reviewed.test.ts
- tests/round-b-onboarding.test.ts
- tests/ui-color-rules.test.ts
- scripts/mobile-width-check.mjs
- scripts/contrast-check.mjs
