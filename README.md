# CareSync

CareSync is a full-stack telehealth and specialist booking platform. Patients find a doctor by the hours that are really free, book and pay for a slot, and get their prescription online. Doctors run their schedule and patient queue. Admins verify doctors and watch over users, bookings and payments.

- **Live site:** <https://caresync-client-front.vercel.app>
- **API:** <https://caresync-server-back.vercel.app/api/health>
- **Server code:** <https://github.com/ArifsCreative/caresync-server>

This is a demo. Every doctor, clinic, review and figure is sample data.

## Test logins

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@caresync.com` | `Patient@1234` |
| Doctor (operator) | `doctor@caresync.com` | `Doctor@1234` |
| Admin | `caresyncadmin@gmail.com` | Supplied with the submission |

These accounts are open to everyone, so please do not enter anything private in them.

## Key features

**For everyone**

- Doctor search by department, condition, city, visit type and fee, with sorting and pages from the server
- The Day Strip: each doctor's day on one line, with the open slots lit
- Clinics and departments, How It Works, About Us, and a contact page with support tickets, helplines and a map
- Dark and light mode that the browser remembers

**For patients**

- Booking that holds the slot for 20 minutes while the patient pays through the SSLCommerz sandbox
- Appointments with live status, cancelling, payment history, and an invoice as a PDF file
- Prescriptions and notes to download, reviews after a completed visit, and saved specialists
- AI Health Assistant (Gemini) that suggests a department and matching doctors, and sends emergencies to 999

**For doctors**

- An application with a licence picture, checked by an admin
- Creating, editing and removing slots, which can never overlap
- A patient queue with symptoms, earlier visits, attendance, progress and digital prescriptions
- Analytics and earnings from a MongoDB aggregation

**For admins**

- Doctor applications, licence documents and verification badges
- Users, roles and suspension, bookings, departments and support tickets
- A payment audit with refunds, and an overview of revenue, users and top specialties

## Technology

Next.js (App Router), React, TypeScript, Tailwind CSS 4, Radix UI, Lucide and Sonner. The API is a separate Express and MongoDB Atlas project.

The browser only talks to this site. Next.js forwards `/api/*` to the Express server, so the login cookie stays first-party and CORS is not needed.

## Run it locally

You need Node.js 22 or newer.

1. Set up and start the [CareSync server](https://github.com/ArifsCreative/caresync-server) on port 5000
2. Clone this repository and install the packages: `npm install`
3. Copy `.env.example` to a new file named `.env.local`
4. Start the app: `npm run dev`
5. Open <http://localhost:3000>

| Setting | What it is |
| --- | --- |
| `API_ORIGIN` | Address of the Express server. `http://localhost:5000` on your computer |

Never commit `.env.local`. Git already ignores it.

## Deploy it

On Vercel, import this repository, set `API_ORIGIN` to the address of the live server, and deploy.
