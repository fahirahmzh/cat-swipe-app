# Paws & Preferences 🐾

A simple swipe-based web application that helps users discover their preferred type of cats by swiping left or right, inspired by popular swipe-style interfaces.

This project is developed as part of a technical task following the instructions provided by Netizen Experience.

---

## 🎯 Objective

The objective of this application is to:
- Present users with a series of cat images
- Allow users to express preference by swiping:
  - 👉 Right to **Like**
  - 👈 Left to **Dislike**
- Display a summary of liked cats after all images have been viewed

---

## 🐱 Image Source

All cat images are dynamically sourced from **Cataas (Cat as a Service)**:
- https://cataas.com/

This ensures compliance with the task requirement that all images must originate from Cataas.

---

## 🛠️ Tech Stack

- **HTML** – Page structure
- **CSS** – Styling and mobile-friendly layout
- **JavaScript** – Application logic and swipe interaction
- **Live Server** – Local development and testing

---

## ✨ Features

- Single-page application
- Swipe left (dislike) and swipe right (like)
- Like and dislike buttons as alternative input
- Mobile-friendly swipe gesture using touch events
- Summary page showing:
  - Total number of liked cats
  - Display of liked cat images

---

## 📱 Mobile Testing

The application supports touch-based swipe gestures and has been tested using:
- Mobile devices on the same network via Live Server
- Browser mobile device emulation

---

## 🚀 How to Run the Project

### Option 1: Using Live Server (Recommended)

1. Open the project folder in **Visual Studio Code**
2. Right-click on `index.html`
3. Select **Open with Live Server**
4. Access the application via browser

To test on a mobile device:
- Ensure laptop and phone are on the same WiFi
- Use the laptop’s IPv4 address, e.g.:
