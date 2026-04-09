Here is a comprehensive `README.md` file tailored to the Learnify single-page application you provided. 

***

# Learnify — Learn Without Limits 🎓

Learnify is a highly interactive, responsive, single-page front-end template for a modern e-learning platform. Built entirely in a single file using HTML, CSS, and Vanilla JavaScript, it features a sleek UI, theme toggling, real-time search, course filtering, and a functional mock student dashboard.

---

## ✨ Features

* **Modern UI/UX:** A clean, accessible design with smooth CSS keyframe animations, glassmorphism effects, and a fully responsive layout (Mobile, Tablet, Desktop).
* **Light & Dark Theme:** Built-in theme toggler that automatically persists user preference across sessions using `localStorage`.
* **Real-Time Search:** Debounced search bar with an auto-suggest dropdown. It scans course titles, categories, instructors, and even subtopic descriptions.
* **Dynamic Course Filtering:** Instantly filter the featured course grid by categories (Development, Design, Data Science, etc.).
* **Interactive Course Cards:** View pricing, metadata, and expand the "Curriculum" panel to see detailed subtopics without leaving the page.
* **Mock Authentication:** Styled Sign-In and Sign-Up modals with built-in validation for a demo account.
* **Student Dashboard:** A sliding side-panel where logged-in users can view enrolled courses, update course progress, and remove courses.
* **Infinite Testimonial Scroll:** A smooth, CSS-powered infinite marquee displaying student reviews.

---

## 🚀 Getting Started

Because Learnify is built without external dependencies or build tools, running it is incredibly straightforward.

1. **Download** the `learnify.html` file.
2. **Open** the file directly in any modern web browser (Chrome, Firefox, Safari, Edge).

### 🔑 Testing the Demo Account
To explore the interactive dashboard and enrollment features, click the **Sign In** button in the navigation bar and use the following built-in credentials:

* **Email:** `student@learnify.com`
* **Password:** `learn123`

*Once logged in, click "Enroll" on any course and click the "My Courses" button in the nav bar to see it added to your personal dashboard!*

---

## 🛠️ Tech Stack

* **HTML5:** Semantic markup structure.
* **CSS3:** Custom properties (CSS variables) for robust theming, Flexbox, CSS Grid, media queries, and native animations. Zero external CSS frameworks (like Tailwind or Bootstrap) were used.
* **Vanilla JavaScript:** Handles all local state management (courses, user enrollment arrays), DOM manipulation, search debouncing, and event listeners.
* **Typography:** Google Fonts ([Fraunces](https://fonts.google.com/specimen/Fraunces) for headings, [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for body text).
s
---

## 📂 Customizing the Content

All dynamic data is stored locally in JavaScript arrays inside the `<script>` tag at the bottom of the file. You can easily populate your own content by modifying these variables:

* `courses`: An array of objects. You can modify titles, categories, prices, badges (new, hot, bestseller), and nested `subtopics`. 
* `testimonials`: An array of objects for the infinite scrolling review section. 

To adjust the theme colors, you can edit the CSS Variables located in the `:root` and `html.light` pseudo-classes at the top of the `<style>` block.