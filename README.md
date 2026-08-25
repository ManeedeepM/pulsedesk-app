# PulseDesk Pro — Smart Customer Support & Incident Ticket Platform

> A full-featured customer support and incident management web application designed for fast triaging, multi-criteria filtering, and seamless ticket resolution. Built for Day 2 of the Web Developer Technical Assessment.

---

## 🌐 Live Demo & Repository

* **Live Application:** [https://pulsedesk-app.netlify.app/]
* **Source Code:** [https://github.com/ManeedeepM/PulseDesk-Pro](https://github.com/ManeedeepM/PulseDesk-Pro)

---

## 🚀 Core Features & Functionality

* **Complete CRUD Engine:** Create, inspect, edit details, adjust status/priority, and delete support incidents with custom confirmation modals.
* **Instant Multi-Criteria Filtering:** Live search by incident subject, requester email, or ticket ID, combined with multi-select dropdowns for Status, Priority, and Department.
* **Real-Time Analytics Badges:** Dynamically calculated metrics summarizing Total Tickets, Open, In Progress, Resolved, and Active High Priority incidents.
* **Quick Status Inline Triage:** Direct in-table status switching (`Open` ➔ `In Progress` ➔ `Resolved`) with instantaneous reactive recalculations.
* **Client-Side Persistence:** Integrated `localStorage` synchronization ensuring all state modifications and tickets persist across page refreshes.
* **Form Validation:** Validated input forms with clean state resets and error mitigation.
* **100% Mobile & Tablet Responsive:** Built with Tailwind CSS flex/grid utilities to deliver a seamless experience on viewports from 375px mobile to widescreen desktops.

---

## 🛠️ Tech Stack & Tools

* **Frontend Framework:** React.js (Vite)
* **Styling & Design System:** Tailwind CSS
* **Icons:** Lucide React
* **Data Layer:** React State Hooks (`useState`, `useEffect`) + Browser `localStorage` API
* **Deployment:** Netlify
* **Version Control:** Git & GitHub

---

## 📁 Project Structure

```text
pulsedesk-app/
├── public/
│   ├── favicon.svg
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── StatsOverview.jsx
│   │   ├── FilterBar.jsx
│   │   ├── TicketList.jsx
│   │   ├── TicketModal.jsx
│   │   └── DeleteModal.jsx
│   ├── data/
│   │   └── initialTickets.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
