# ElderCare Hub

**Accessible Senior Safety, Health Monitoring & Multi-Patient Care Platform**

**Live Website:** [https://eldercare-orpin.vercel.app](https://eldercare-orpin.vercel.app)


## Patent

**Patent Document:** [View Patent on Google Drive](https://drive.google.com/file/d/1ZmpQ6PKyuTDTsQwbV9iQl6tm2XGdOK6P/view?usp=sharing)


[![Live Demo](https://img.shields.io/badge/Live%20Demo-eldercare--orpin.vercel.app-2563EB?style=flat-square)](https://eldercare-orpin.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-2563EB?style=flat-square&logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-16A34A?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License: Academic](https://img.shields.io/badge/Purpose-Academic%20%26%20Demo-64748B?style=flat-square)](#)

---

## Overview

Older adults living independently face serious risks during sudden falls, missed medications, and delayed emergency responses.  
**ElderCare Hub** is a clean, multilingual (`EN | JP`), elderly-friendly web platform with large `18px+` text and `20px+` buttons that brings **multi-patient registration, role-based access, fall detection, SOS alerts, medicine tracking, household helper booking, and an AI medical assistant** into one unified interface.

---

## Key Features

- **Multi-Patient & Family Registration (`/register`)** — Register multiple elderly relatives (e.g., Grandfather and Grandmother) with **at least 3 family emergency contacts** and **1 assigned family doctor**. Reusing a family or doctor email links them across multiple patients with a single login.
- **Role-Based Authentication (`/login`)** — Separate logins for **Patient**, **Family Member**, and **Doctor** with SHA-256 password hashing and strict patient-visibility isolation.
- **Live Health Dashboard (`/dashboard`)** — Distinct dashboard views per role displaying Heart Rate, Blood Pressure, Steps (% of 5,000 goal), Sleep, Fall Status, Medicine Status, and Medication Adherence with clinical range badges.
- **Fall Detection (`/fall-detection`)** — 4-step accelerometer workflow simulation with a full-screen red alert, audible Web Audio chime, **10-second cancel countdown**, and immediate family notification links if unanswered.
- **Emergency SOS & Contacts (`/emergency`)** — One-tap instant **SOS** button (no countdown), 5 emergency scenario tags, live browser **GPS location** (Google Maps pin), **Call (`tel:`)**, **SMS (`sms:`)**, and **WhatsApp (`wa.me`)** buttons, plus a date-stamped **Alert Log**.
- **Medicine Schedule & Daily Routine (`/medicine`)** — Morning, Afternoon, and Night doses that automatically display **Missed** in red when overdue, recorded-at timestamps, reset option for accidental taps, and 5 daily routine checkboxes *(Patient write access; Family/Doctor view-only)*.
- **Helper Booking & Maharashtra Map (`/helpers`)** — Browse, search, and filter **18 helpers across Maharashtra, India** (all pricing in **INR `₹`**), duration-based totals (`1–4 hrs`), booking validation, confirmation modal, and an **on-demand interactive OpenStreetMap** (closed by default) with approximate straight-line distance, ETA, and Google Maps road directions. *(Available to Patients and Family only.)*
- **Medical Assistant & Reminders (`/assistant`)** — General health Q&A chatbot (with safety disclaimer & 300-char limit), JPG/PNG/WebP image upload validation (`≤ 5 MB`) for medicine/prescription previews, and validated custom reminders.

---

## Role-Based Permissions Matrix

| Module | Patient | Family Member | Doctor |
| :--- | :---: | :---: | :---: |
| **Dashboard (`/dashboard`)** | Edit own profile & vitals snapshot | Multi-patient monitor (**View-Only**) | Clinical overview, medical notes & adherence (**View-Only**) |
| **Medicine & Routine (`/medicine`)** | Mark Taken / Missed / Reset & check routines | **View-Only** | **View-Only** |
| **Fall Detection (`/fall-detection`)** | Trigger simulation & reset | **View-Only** (+ notify links on alert) | **View-Only** (+ notify links on alert) |
| **Emergency SOS (`/emergency`)** | Full SOS + manage contacts | Call / SMS / WhatsApp + manage contacts | Call / SMS / WhatsApp (**contacts read-only**) |
| **Helpers & Map (`/helpers`)** | Browse, map & book helpers | Browse, map & book helpers for patient | **Restricted** |
| **Medical Assistant (`/assistant`)** | Full access | Full access | Reference access |

---

## System Architecture

```mermaid
flowchart TD
    subgraph Users["User Roles"]
        P["Patient Account"]
        F["Family Member (Min 3)"]
        D["Family Doctor (Min 1)"]
    end

    subgraph Client["Next.js App Router (JavaScript + React + Tailwind CSS)"]
        NAV["Navbar + EN/JP Toggle"]
        AUTH["AuthGuard & Role Scoping (data/auth.js)"]
        CTX["AppProvider State Context (SHA-256 Auth)"]
        VAL["Input & Clinical Validators (data/validation.js)"]
    end

    subgraph Pages["Application Pages"]
        REG["/register - Multi-Patient Onboarding"]
        LOG["/login - Role-Based Sign In"]
        DASH["/dashboard - Role-Specific Monitor"]
        FALL["/fall-detection - 10s Countdown Alert"]
        SOS["/emergency - SOS, GPS & Alert Log"]
        MED["/medicine - Schedule & Daily Routine"]
        HELP["/helpers - 18 Helpers + INR + Map"]
        ASST["/assistant - Health Q&A & Reminders"]
    end

    subgraph Services["Browser & External Integrations"]
        LS["Browser localStorage (Session & Data)"]
        GEO["Geolocation API & Web Audio Alarm"]
        OSM["OpenStreetMap Embed & Google Maps Directions"]
        API["Vercel Serverless API (/api/send-alert)"]
        EXT["Optional: Twilio SMS & Resend Email"]
    end

    P --> NAV
    F --> NAV
    D --> NAV
    NAV --> AUTH
    AUTH --> CTX
    CTX --> VAL
    CTX --> Pages

    REG --> CTX
    LOG --> CTX
    DASH --> LS
    MED --> LS
    HELP --> OSM
    SOS --> GEO
    FALL --> GEO
    SOS --> API
    FALL --> API
    API -. "When env vars set" .-> EXT
```

---

## Fall Detection Workflow

In production hardware (phone or smartwatch accelerometer), a fall alert evaluates:

1. **Sudden Drop** — Rapid downward acceleration detected.
2. **Tilt > 70°** — Orientation shifts beyond 70 degrees.
3. **No Movement (10 sec)** — No recovery motion detected for 10 seconds.
4. **Countdown & Alert** — Full-screen red alert with audible chime and a **10-second cancel window**. If not cancelled, the alert is logged with live GPS and notification actions for all linked family members and the assigned doctor.

---

## Demo Accounts

All pre-seeded demo accounts share the password: **`Demo@123`**

| Role | Email | Access Scope |
| :--- | :--- | :--- |
| **Patient** | `patient@demo.com` | *Demo - Sato Hanako* (Full patient controls) |
| **Family (Son)** | `son@demo.com` | *Demo - Sato Hanako* (Monitor + book helpers) |
| **Family (Daughter)** | `daughter@demo.com` | *Demo - Sato Hanako* (Monitor + book helpers) |
| **Family (Relative)** | `relative@demo.com` | *Demo - Sato Hanako* (Monitor + book helpers) |
| **Doctor** | `doctor@demo.com` | *Demo - Sato Hanako* (Clinical view-only) |

---

## Project Structure

```text
eldercare-hub/
├── app/
│   ├── api/send-alert/route.js   # Optional Twilio SMS / Resend Email API route
│   ├── assistant/page.js         # AI health Q&A, image preview & custom reminders
│   ├── dashboard/page.js         # Distinct Patient, Family & Doctor dashboards
│   ├── emergency/page.js         # Instant SOS, GPS, contacts & alert log
│   ├── fall-detection/page.js    # Fall simulation & 10-second alert workflow
│   ├── helpers/page.js           # 18 Maharashtra helpers (INR) & booking flow
│   ├── login/page.js             # Role-based sign-in with demo account chips
│   ├── medicine/page.js          # Medicine tracker & daily routine checkboxes
│   ├── register/page.js          # Multi-patient, 3+ family & doctor registration
│   ├── globals.css               # Tailwind layers & accessible styles
│   ├── layout.js                 # Root layout with AppProvider & Navbar
│   └── page.js                   # Landing page
├── components/
│   ├── AppProvider.js            # Multi-patient state, RBAC & localStorage sync
│   ├── AuthGuard.js              # Route guard for authenticated access
│   ├── DashboardCard.js          # Reusable vitals card with range badge
│   ├── FallAlert.js              # Countdown overlay & emergency action links
│   ├── MaharashtraMap.js         # Collapsible OpenStreetMap helper location map
│   ├── MedicineCard.js           # Medicine card (interactive or view-only)
│   ├── Navbar.js                 # Role-aware navigation & EN/JP toggle
│   ├── PatientSwitcher.js        # Scoped active patient selector
│   └── SOSButton.js              # Scenario selector & instant SOS trigger
├── data/
│   ├── alertUtils.js             # GPS, alarm audio, phone/email validation & links
│   ├── auth.js                   # SHA-256 password hashing & role scoping helpers
│   ├── data.js                   # Demo data, Maharashtra helpers & EN/JP strings
│   └── validation.js             # Date/time, upload, reminder & vital assessors
├── public/
│   └── sato-hanako.jpg           # Demo portrait asset
├── MediVision-main/              # Original HTML/CSS/JS, Flask & Streamlit OCR archive
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── tailwind.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js** `18+` and **npm**

### Run Locally

```bash
git clone https://github.com/shwetadraut01-web/eldercare-hub.git
cd eldercare-hub
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Deploy on Vercel

```bash
npx vercel --prod
```

#### Optional Environment Variables (Automatic Background Alerts)

To enable silent automatic SMS and email delivery via `/api/send-alert`, add these inside **Vercel → Project Settings → Environment Variables**:

| Variable | Purpose |
| :--- | :--- |
| `RESEND_API_KEY` | Automatic email alerts via Resend |
| `ALERT_FROM_EMAIL` | Verified sender email address |
| `TWILIO_ACCOUNT_SID` | Automatic SMS alerts via Twilio |
| `TWILIO_AUTH_TOKEN` | Twilio authentication token |
| `TWILIO_FROM_NUMBER` | Twilio sender phone number |

Without these variables, the app honestly reports that server delivery is unconfigured and provides instant one-tap **Call**, **SMS**, and **WhatsApp** alert buttons.

---

## Current Scope & Production Notes

- Accounts and patient records are currently stored in browser **`localStorage`** with SHA-256 hashed passwords—ideal for demos and single-browser testing.
- For **true multi-device production deployment** (where separate phones for Patient, Family Members, and Doctor sync securely in real time), connect a cloud backend such as **Supabase Auth + PostgreSQL** or **Firebase Auth + Firestore** with server-side access policies.

---


