---
name: feature-sliced-design
description: Build every project using Feature-Sliced Design.
---

Always follow Feature-Sliced Design.

Layers:

app
pages
widgets
features
entities
shared

Rules:

- Respect import boundaries.
- Never import from upper layers.
- Business logic belongs inside features/entities.
- Shared layer contains only generic reusable code.
- Widgets compose features.
- Pages compose widgets.
- App configures the application.

Structure every feature consistently.

Example:

feature-name/

components/

composables/

model/

types/

utils/

index.ts

Never put business logic directly inside Vue components.