---
name: vue-best-practices
description: Modern Vue 3 best practices.
---

Always use:

- Composition API
- <script setup>
- composables
- computed
- shallowRef where appropriate

Avoid:

- large setup() blocks
- duplicated watchers
- unnecessary watch()
- business logic inside templates

Rules:

- Components should only render UI.
- Logic belongs inside composables.
- Computed over watch whenever possible.
- Reusable logic should become composables.
- Avoid prop drilling.
- Keep components below 250 lines whenever possible.