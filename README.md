Developed as a collaborative college project with team members. This repository contains my copy of the project.

# 🎓 College Club Portal

A complete college club management portal converted from PHP to pure **HTML + Vanilla JavaScript** with **EmailJS** for email OTP verification and **localStorage** for data storage (mirrors a MySQL schema).

---

## 📁 Project Structure

```
college-clubs/
├── index.html            ← Landing page
├── login.html            ← Login page
├── signup.html           ← Signup + Email OTP verification
├── dashboard.html        ← Main dashboard
├── clubs.html            ← Manage clubs
├── events.html           ← Events management
├── members.html          ← All members view
├── announcements.html    ← Club announcements
├── club_detail.html      ← Individual club detail
├── club_members.html     ← Club-specific members
├── css/
│   └── style.css         ← All styles
├── js/
│   └── app.js            ← Shared logic, DB helpers, auth
└── database.sql          ← MySQL schema (for backend use)
```

---

## ⚙️ EmailJS Setup (for OTP email)

1. Go to [https://www.emailjs.com](https://www.emailjs.com) and create a free account
2. Add an **Email Service** (Gmail, Outlook, etc.) → note your **Service ID**
3. Create an **Email Template** with these variables:
   - `{{to_name}}` — recipient name
   - `{{to_email}}` — recipient email  
   - `{{otp}}` — the 6-digit OTP code
   - Set **To Email** field to: `{{to_email}}`
4. Note your **Template ID** and **Public Key**
5. Open `js/app.js` and update lines 6–8:

```js
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

---

## 🚀 How to Run

**No server needed!** Just open `index.html` in any browser.

- Double-click `index.html`, OR
- Use VS Code Live Server extension, OR
- `python -m http.server 8000` then visit `http://localhost:8000`

---

## 🔐 Default Login

| Username | Password | Role  |
|----------|----------|-------|
| admin    | admin123 | Admin |

Or register a new account via Sign Up with email OTP verification.

---

## 🗄️ Database (localStorage → MySQL mapping)

| localStorage Key   | MySQL Table   |
|--------------------|---------------|
| `cc_users`         | `users`       |
| `cc_clubs`         | `clubs`       |
| `cc_members`       | `members`     |
| `cc_events`        | `events`      |
| `cc_announcements` | `announcements` |

The `database.sql` file contains the full MySQL schema if you want to connect a real backend later.

---

## ✨ Features

- ✅ User registration with **email OTP verification** (EmailJS)
- ✅ Login/logout with session management
- ✅ Dashboard with stats
- ✅ Club management (add, delete, view)
- ✅ Event management (add, delete, filter by club)
- ✅ Member management (add, remove per club)
- ✅ Announcements (post, delete)
- ✅ Admin vs Student roles
- ✅ Responsive design
- ✅ Demo mode (shows OTP on screen if EmailJS not configured)

---

## 📧 EmailJS Template Example

Subject: `{{otp}} – Your College Clubs Verification Code`

Body:
```
Hello {{to_name}},

Your verification code for College Club Portal is:

{{otp}}

This code expires in 10 minutes. Do not share it with anyone.

— College Club Portal Team
```
