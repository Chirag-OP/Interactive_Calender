# 📅 Interactive Calendar Component

A polished, responsive calendar component built using **React + Tailwind CSS**, inspired by a physical wall calendar design. This project focuses on delivering a clean UI, smooth interactions, and thoughtful user experience.

---

## ✨ Features

* 📆 **Wall Calendar UI**

  * Hero image with month-based visuals
  * Clean, structured calendar grid

* 🔵 **Date Range Selection**

  * Select start and end dates
  * Highlight selected range
  * Distinct visual states for start/end

* 📝 **Notes Section**

  * Write notes directly in the app
  * Persistent storage using `localStorage`

* 📱 **Fully Responsive**

  * Desktop: Structured layout with visual balance
  * Mobile: Stacked layout optimized for touch

* 🎨 **UI/UX Enhancements**

  * Smooth transitions
  * Hover & active states
  * Modern color scheme

---

## 🧠 Design Decisions

* **Component Structure**
  The UI is split into separate components (Hero, Calendar, Notes) to maintain modularity and improve readability.

* **State Management**
  React’s `useState` was used for managing selected date ranges, keeping the logic simple and predictable.

* **Range Selection Logic**
  Implemented a two-click selection model (start → end) with automatic swapping if the end date is earlier than the start date, ensuring a smooth user experience.

* **Styling Approach**
  Tailwind CSS was used for rapid UI development and consistent styling. Utility classes helped maintain responsiveness and reduce custom CSS.

* **Hero Design**
  A clipped hero image was used to mimic a physical wall calendar aesthetic and create a strong visual hierarchy.

* **Persistence Strategy**
  `localStorage` was used to persist notes across reloads, as backend integration was not required for this task.

* **Responsive Design**
  A mobile-first approach was followed. Layout switches from vertical (mobile) to horizontal (desktop) using Tailwind breakpoints.

* **Performance Consideration**
  Kept the implementation lightweight without unnecessary libraries to ensure fast load and smooth interaction.

---

## 🛠 Tech Stack

* **React (Vite)**
* **Tailwind CSS**

---

## 🧠 Design Decisions

* Used **clip-path** to create a visually appealing hero section
* Implemented **range selection logic** using state management
* Followed **mobile-first responsive design**

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── calendar.jsx
 │    ├── hero_img.jsx
 │    ├── notes.jsx
 │
 ├── App.jsx
 ├── main.jsx
```

---

## ▶️ How to Run Locally

```bash
# Clone repo
git clone <your-repo-link>

# Install dependencies
npm install

# Run dev server
npm run dev
```

---

## 🎥 Demo

[Watch Demo Video](https://youtu.be/AOPZLNIioVQ)

---

## 🌐 Live Demo 



---

## 🚧 Future Improvements

* Per-date or per-month notes
* Drag-based date selection
* Theme switching based on image
* Keyboard navigation

---

## 🙌 Acknowledgements

Inspired by a wall calendar design concept focusing on blending aesthetics with functionality.

---
