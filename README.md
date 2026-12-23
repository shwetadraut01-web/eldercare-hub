# ElderCare Hub

**Live Demo:** [https://eldercare-hub.vercel.app](https://eldercare-hub.vercel.app) _(Update this URL after Vercel deployment)_  
**Repository:** [https://github.com/shwetadraut01-web/eldercare-hub](https://github.com/shwetadraut01-web/eldercare-hub)

---

## Problem

Elderly people living alone can fall and lose consciousness without anyone noticing.  
When help arrives late, preventable injuries become life-threatening emergencies.

## Solution

ElderCare Hub is a clean, globally accessible, multilingual (`EN | JP`) senior safety web app designed with large `18px+` text and `20px+` buttons for older adults and families everywhere.  
It monitors daily health vitals with demo data, detects simulated falls with a 10-second cancel countdown, and provides an instant one-tap SOS button.  
Families stay reassured with medication reminders, daily routine checklists, emergency contact dialing, and a live alert log—with no login or backend required.

## Features

1. **Fall Detection with 10 sec Countdown** — Full-screen red alert with cancel option; automatically alerts family and hospital if unanswered.
2. **SOS Button** — One-tap red emergency button with no countdown that immediately shows "Help is on the way" and logs the alert.
3. **Medicine Reminder** — Morning, Afternoon, and Night tracking that automatically marks unconfirmed overdue doses as **Missed** in red, plus 5 daily routine checkboxes.
4. **Health Dashboard with Demo Data** — Profile card for Demo - Sato Hanako (Age 78, Home) with Heart Rate, Blood Pressure, Steps, Sleep, Fall Status, Medicine Status, and **Try with Demo Data**.
5. **Emergency Contacts + Alert Log** — One-tap Call links for Son, Daughter, and Nearest Hospital paired with a live Time + Alert + To Whom log.

## How It Works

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
- **JavaScript** (No TypeScript, No backend, No MongoDB, No login)
- **Vercel** (Deployment-ready)

## Patent

**Patent Published - ElderCare Fall Detection System**

*(Add the official patent publication link and research paper link inside `data/data.js` under `PROJECT_LINKS`.)*

## Screenshots

### Home Page
![ElderCare Hub Home Page](./screenshots/home.png)

### Health Dashboard
![ElderCare Hub Dashboard](./screenshots/dashboard.png)

### Fall Detection Alert
![ElderCare Hub Fall Detection](./screenshots/fall.png)

## Author

**Shweta Draut**
