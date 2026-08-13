# ⚡ SafeX Newsletter Signup Widget

A modern, responsive, and embeddable **Newsletter Signup Widget** featuring instant client-side validation, inline error messaging, custom subscription preferences, smooth loading micro-interactions, and a sleek dark glassmorphic design system.

---

## 🌟 Key Features

1. **Compact Embeddable Form**:
   - Optional **Name** input with validation hygiene checks.
   - Required **Email** input with RFC-compliant validation regex.
   - Interactive **Topic Interest Pills** (Security, Dev Updates, AI Tech).
2. **Real-time Client-side Validation**:
   - Instant inline error messages on `blur` and user `input`.
   - Visual feedback state icons (`✓` valid, `⚠️` error).
   - Accessibility features (`aria-invalid`, `aria-live` error alerts).
3. **Mock Async Submit & Success State**:
   - Animated loading spinner during mock API request.
   - Smooth animated transition to a customized Success State card with email confirmation details and a 1-click reset option.
4. **Flexible Placement Modes**:
   - Interactive context switcher demonstrating **Standalone**, **Sidebar**, and **Footer** layout embedding.

---

## 📁 Repository Structure

```text
NewsLetter/
├── index.html        # Main HTML5 page & widget markup
├── styles.css        # CSS3 custom properties, glassmorphism & responsive layout rules
├── script.js        # JavaScript validation logic, mock submit handler & embed switcher
└── README.md         # Documentation & setup instructions
```

---

## 🚀 How to Run Locally

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Alisha-ahm/SafeX-NewsLetter-Signup.git
   cd SafeX-NewsLetter-Signup
   ```

2. **Open in Browser**:
   - Simply double-click `index.html` or open it using any local web server (e.g. VS Code Live Server, `npx serve`, or `python -m http.server 8000`).

---

## 🌐 Live GitHub Pages Deployment

The application is configured to be deployed on GitHub Pages:
- **Repository**: [https://github.com/Alisha-ahm/SafeX-NewsLetter-Signup](https://github.com/Alisha-ahm/SafeX-NewsLetter-Signup)
- **Live URL**: `https://alisha-ahm.github.io/SafeX-NewsLetter-Signup/`

### Deployment Steps:
1. Go to repository **Settings** -> **Pages**.
2. Under **Build and deployment** -> **Source**, select **Deploy from a branch**.
3. Choose `main` branch and `/ (root)` folder, then click **Save**.

---

## 🛠️ Built With

- **HTML5**: Semantic tags & accessible form structure.
- **CSS3**: Modern Flexbox/Grid, CSS Variables, Glassmorphism, animations.
- **JavaScript (ES6+)**: Event delegation, Async/Await simulated network requests, Regex validation patterns.

---

## 📄 License

MIT License © 2026 Alisha & SafeX Team.
