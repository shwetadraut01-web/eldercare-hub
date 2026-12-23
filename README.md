# ElderCare Hub

**Live Demo:** [https://eldercare-orpin.vercel.app](https://eldercare-orpin.vercel.app)  
**Repository:** [https://github.com/shwetadraut01-web/eldercare-hub](https://github.com/shwetadraut01-web/eldercare-hub)

---

## Problem

Elderly people living alone can fall and lose consciousness without anyone noticing.  
When help arrives late, preventable injuries become life-threatening emergencies.

## Solution

ElderCare Hub is a clean, globally accessible, multilingual (`EN | JP`) senior safety and care platform designed with large `18px+` text and `20px+` buttons.  
It brings together health monitoring, fall detection with a 10-second cancel countdown, instant SOS alerts, medicine reminders, daily routines, helper booking, and an AI medical assistant in one simple interface.

## Features

1. **Live Health Dashboard (`/dashboard`)** — Profile card for Demo - Sato Hanako (Age 78, Home) with Heart Rate, Blood Pressure, Steps, Sleep, Fall Status, Medicine Status, and **Try with Demo Data**.
2. **Fall Detection with 10 sec Countdown (`/fall-detection`)** — Full-screen red alert with cancel option; automatically alerts family and hospital if unanswered.
3. **Emergency SOS & Contacts (`/emergency`)** — One-tap red SOS button (no countdown, shows "Help is on the way"), Call links for Son, Daughter, and Nearest Hospital, plus a live Time + Alert + To Whom log.
4. **Medicine Reminder & Daily Routine (`/medicine`)** — Morning, Afternoon, and Night tracking that automatically marks overdue unconfirmed doses as **Missed** in red, plus 5 daily routine checkboxes.
5. **Helper Booking System & Maharashtra Map (`/helpers`)** — Browse, search, and filter 18 household helpers across Maharashtra, India (prices in **INR `₹`**), book with date/time, view where the helper is coming from on an interactive **Maharashtra OpenStreetMap** with distance/ETA and Google Maps route directions, and manage **My Bookings**.
6. **AI Medical Assistant (`/assistant`)** — Health Q&A chatbot in easy language, Medicine Identification preview (Paracetamol sample info), Prescription Analyzer upload preview, and Custom Medicine Reminders.
7. **Python Modules (`MediVision-main/`)** — Included HTML/CSS/JS, Flask (`app.py`), and Streamlit CNN+OCR (`app2.py`) modules.

## How Fall Detection Works

In the real product, the phone or smartwatch accelerometer continuously checks for a fall using these 4 steps:

1. **Sudden Drop** — Detects a rapid downward acceleration.
2. **Tilt >70 Degree** — Confirms body orientation tilted beyond 70 degrees.
3. **No Movement 10 Sec** — Verifies no recovery motion for 10 seconds.
4. **Alert Sent** — Starts a 10-second cancel countdown; if not cancelled, sends an emergency alert to Family + Nearest Hospital and records it in the Alert Log.

For this web demo, the **Simulate Fall** button runs the exact same alert and countdown flow (implemented in `data/data.js` and `components/FallAlert.js`).

## How To Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js** (App Router)
- **React**
- **Tailwind CSS**
- **JavaScript** (No TypeScript, No backend required for the web demo)
- **Vercel** (Live deployment)
- **Additional Modules:** Python Flask, Streamlit, TensorFlow/OCR, Bootstrap, HTML/CSS/JS inside `MediVision-main/`

## Screenshots

### Home Page
![ElderCare Hub Home Page](./screenshots/home.png)

### Health Dashboard
![ElderCare Hub Dashboard](./screenshots/dashboard.png)

### Fall Detection Alert
![ElderCare Hub Fall Detection](./screenshots/fall.png)

## Authors

- **Shreya Raut**
- **Shweta Raut**
- **Mrunali Kulkarni**
- **Atharva Jadhao**

Department of Computer Engineering, Vishwakarma Institute of Technology, Pune
