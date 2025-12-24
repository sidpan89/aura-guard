## 2025-12-24 - Accessibility Patterns in Dashboards
**Learning:** For security metrics, "positive" numbers often mean "negative" outcomes (e.g., more vulnerabilities). Screen reader text needs to explicitly state the sentiment (Improvement vs Regression) because simply reading "Increased by 10%" might be interpreted as good by a user who can't see the red color.
**Action:** Always wrap metric trend indicators with semantic text that interprets the data direction, not just reads the value.
