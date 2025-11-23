TinyLink – URL Shortener

A minimal, production-ready URL shortener similar to Bit.ly.
Built with Next.js, Neon Postgres, and Tailwind CSS.

Live Demo: <https://tiny-link-rose.vercel.app/>
GitHub Repository: <https://github.com/MukeshCheekatla/url-shortener>

📌 Features
Core Functionality

Create short links

Optional custom shortcode

URL validation

Duplicate code detection (409 Conflict)

Redirect using /:code

Redirects increment:

total_clicks

last_clicked timestamp

Delete links

Stats page for each link

Dashboard

List all links

Create new link

Delete link

View stats

Copy short URL

Clean, responsive UI

Disabled buttons during loading

Loading / Empty / Error states

API Endpoints (Fully Compliant with Assignment Spec)
Method	Path	Description
POST	/api/links	Create new link
GET	/api/links	Fetch all links
GET	/api/links/:code	Fetch stats for one link
DELETE	/api/links/:code	Delete link
GET	/healthz	Health check (returns 200)
Required Routes

/ – Dashboard

/code/:code – Stats page

/:code – Redirect route

/healthz – Health check

🧱 Tech Stack

Next.js (App Router)

PostgreSQL (Neon)

Tailwind CSS

Vercel Hosting

Server Components + Client Components Hybrid

No TypeScript — JavaScript only

🗄 Database Schema
CREATE TABLE links (
  id SERIAL PRIMARY KEY,
  code VARCHAR(8) UNIQUE NOT NULL,
  url TEXT NOT NULL,
  total_clicks INTEGER DEFAULT 0,
  last_clicked TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

🚀 Project Structure
app/
 ├── page.jsx                   → Dashboard
 ├── [code]/route.js            → Redirect route
 ├── code/[code]/page.jsx       → Stats page
 └── api/
  ├── links/route.js       → POST + GET links
  ├── links/[code]/route.js→ GET stats + DELETE
  └── healthz/route.js     → Health check
components/
 ├── AddLinkForm.js
 ├── LinkTable.js
lib/
 ├── db.js
 └── validation.js
.env.example

⚙️ Getting Started
1. Clone the Repository
git clone <https://github.com/MukeshCheekatla/url-shortener>
cd url-shortener

2. Install Dependencies
npm install

3. Configure Environment Variables

Copy the example and edit the values. On macOS/Linux run:

```
cp .env.example .env
```

On Windows PowerShell run:

```
Copy-Item .env.example .env
```

Then open `.env` and set:

`DATABASE_URL=your_neon_database_url`
`BASE_URL=http://localhost:3000`

4. Run the Project
npm run dev

Visit the app:
http://localhost:3000

🌐 Deployment

This project is deployed on Vercel with Neon Postgres:

Push code to GitHub

Import repo to Vercel

Add DATABASE_URL + BASE_URL as environment variables

Deploy

Redirects and API routes run on the server automatically.

📊 API Examples
POST /api/links
{
  "url": "https://example.com",
  "code": "docs123"
}

GET /api/links

Returns array of all links.

GET /api/links/docs123

Returns stats for the shortcode.

DELETE /api/links/docs123

Deletes the link.

🧪 Autograder Requirements Covered

/healthz returns 200

Creating link works

Duplicate code → 409

Redirect increments count

Deleted link → 404

All required routes implemented

Clean UI and UX

Buttons disabled during loading