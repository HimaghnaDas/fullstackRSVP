# Event RSVP Manager 📋

A modern, full-stack event guest management application built with **SvelteKit**, **Prisma**, and **PostgreSQL**. Manage your event guests, track RSVP responses, and organize events efficiently.

---

## **Table of Contents**

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Database Schema](#database-schema)
- [API & Server Actions](#api--server-actions)
- [Validation Rules](#validation-rules)
- [Component Documentation](#component-documentation)
- [Usage Guide](#usage-guide)
- [Troubleshooting](#troubleshooting)

---

## **Features** ✨

✅ **Add Guests** - Add new guests with name, email, phone, and RSVP status
✅ **Delete Guests** - Remove guests from your event
✅ **Filter by Status** - View guests by RSVP status (Pending, Attending, Declined)
✅ **Real-time Validation** - Client-side validation with instant feedback
✅ **No Duplicate Emails** - Prevents duplicate email entries
✅ **Phone Format Validation** - Ensures exactly 10-digit phone numbers
✅ **Email Format Validation** - Requires valid email with @ and . 
✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Accessibility** - WCAG compliant with proper ARIA labels
✅ **Server Actions** - Secure server-side data handling with SvelteKit

---

## **Tech Stack**

**Frontend:**
- SvelteKit 2.0+ (Frontend Framework)
- Svelte 5 (UI Library)
- Tailwind CSS (Styling)
- TypeScript (Type Safety)

**Backend:**
- SvelteKit (Server Actions)
- Prisma ORM (Database Query)
- PostgreSQL (Database)

**Development:**
- Vite (Build Tool)
- Node.js 18+ (Runtime)
- Docker & Docker Compose (Database)

---

## **Project Structure**

```
fullstack-assignment/
├── frontend/
│   ├── src/
│   │   ├── lib/
│   │   │   ├── components/
│   │   │   │   └── GuestModal.svelte         # Add guest modal
│   │   │   └── server/
│   │   │       └── db.ts                     # Database utilities
│   │   ├── routes/
│   │   │   ├── +page.svelte                  # Home/landing page
│   │   │   ├── rsvp/
│   │   │   │   ├── +page.svelte              # RSVP manager page
│   │   │   │   └── +page.server.ts           # Server actions & load
│   │   │   └── hooks.server.ts               # Server hooks
│   │   ├── app.css
│   │   └── app.html
│   ├── prisma/
│   │   └── schema.prisma                     # Database schema
│   ├── .env.local                            # Environment variables
│   ├── svelte.config.js
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
|
├── docker-compose.yml                        # Docker setup
└── README.md                                 # This file
```

---

## **Setup & Installation**

### **Prerequisites**

- **Node.js** 18+ ([Download](https://nodejs.org))
- **Docker & Docker Compose** ([Install](https://docs.docker.com/get-docker/))
- **Git** ([Download](https://git-scm.com))

### **Step 1: Clone & Navigate**

```bash
cd frontend
```

### **Step 2: Install Dependencies**

```bash
npm install
```

### **Step 3: Setup Prisma**

```bash
# Install Prisma if not already installed
npm install @prisma/client
npm install -D prisma

# Generate Prisma client
npx prisma generate
```

### **Step 4: Configure Environment**

Create `.env.local` in the `frontend/` directory:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/eventguests"
```

### **Step 5: Start PostgreSQL Database**

From project root:

```bash
# Start PostgreSQL container
docker-compose up -d

# Verify it's running
docker ps
```

### **Step 6: Push Database Schema**

```bash
npx prisma db push
```

### **Step 7: Start Development Server**

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## **Database Schema**

### **Guests Table**

```sql
CREATE TABLE IF NOT EXISTS guests (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'attending', 'declined')),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_guests_status ON guests(status);
CREATE INDEX idx_guests_email ON guests(email);
```

### **Prisma Schema**

```prisma
model Guest {
  id        Int     @id @default(autoincrement())
  name      String
  email     String  @unique
  phone     String?
  status    String  @default("pending")
  created_at DateTime @default(now())

  @@index([status])
}
```

**Fields:**
- `id`: Unique identifier (auto-incremented)
- `name`: Guest's full name
- `email`: Guest's email (unique, prevents duplicates)
- `phone`: Guest's phone number (optional)
- `status`: RSVP status (pending, attending, declined)
- `created_at`: Timestamp when guest was added

---

## **API & Server Actions**

### **Server Actions** (Located in `src/routes/rsvp/+page.server.ts`)

#### **Load Function** (GET)
Fetches all guests from database on page load.

```typescript
export const load = async () => {
  const guests = await prisma.guest.findMany({
    orderBy: { created_at: 'asc' }
  });
  return { guests };
}
```

**Response:**
```json
{
  "guests": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "status": "attending",
      "created_at": "2025-11-01T07:00:00Z"
    }
  ]
}
```

---

#### **createGuest Action** (POST)
Creates a new guest with validation.

**Form Data:**
```
name: string (required)
email: string (required, unique, must have @ and .)
phone: string (optional, must be 10 digits if provided)
status: 'pending' | 'attending' | 'declined'
```

**Success Response:**
```json
{
  "success": true,
  "guest": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "9123456789",
    "status": "pending",
    "created_at": "2025-11-01T07:30:00Z"
  }
}
```

**Error Response:**
```json
{
  "error": "Email already exists"
}
```

---

#### **deleteGuest Action** (POST)
Deletes a guest by ID.

**Form Data:**
```
id: number (required)
```

**Success Response:**
```json
{
  "success": true,
  "message": "Guest deleted successfully"
}
```

---

## **Validation Rules**

### **Email Validation**

| Rule | Pattern | Valid | Invalid |
|------|---------|-------|---------|
| **Required** | Must not be empty | `user@domain.com` | `` |
| **Format** | Must contain `@` | `user@domain.com` | `userdomain.com` |
| **Domain** | Must contain `.` after `@` | `user@domain.com` | `user@domain` |
| **Unique** | No duplicates in database | First entry | Duplicate email |

**Regex Pattern:**
```regex
^[^\s@]+@[^\s@]+\.[^\s@]+$
```

### **Phone Validation**

| Rule | Pattern | Valid | Invalid |
|------|---------|-------|---------|
| **Optional** | Can skip if not needed | `` (empty) | N/A |
| **Length** | Exactly 10 digits | `9876543210` | `98765432` (9 digits) |
| **Format** | Numbers only | `9876543210` | `98-765-4321` (with dashes) |
| **No Spaces** | No spaces allowed | `9876543210` | `9876 543210` |

**Regex Pattern:**
```regex
^\d{10}$
```

### **Name Validation**

| Rule | Pattern | Valid | Invalid |
|------|---------|-------|---------|
| **Required** | Must not be empty | `John Doe` | `` |
| **Max Length** | Up to 255 characters | `John Doe` | (exceeds limit) |

### **Status Validation**

| Rule | Values | Valid | Invalid |
|------|--------|-------|---------|
| **Enum** | Only 3 options | `pending` | `maybe` |
| | | `attending` | |
| | | `declined` | |

---

## **Component Documentation**

### **GuestModal Component**
**File:** `src/lib/components/GuestModal.svelte`

**Props:**
```typescript
interface Props {
  isModalOpen?: boolean;      // Control modal visibility
  title?: string;             // Modal title
  onclose?: () => void;       // Callback when modal closes
}
```

**Usage:**
```svelte
<GuestModal 
  isModalOpen={isOpen}
  title="Add New Guest"
  onclose={() => isOpen = false}
/>
```

**Features:**
- Real-time email validation
- Real-time phone validation with digit count
- Error messages displayed instantly
- Submit button disabled if validation fails
- Escape key to close
- Click outside to close
- Accessible (ARIA labels)

---

### **RSVP Page Component**
**File:** `src/routes/rsvp/+page.svelte`

**Features:**
- Display guest list in a table
- Filter by status (All, Pending, Attending, Declined)
- Show statistics (total guests by status)
- Delete guests with confirmation
- Responsive design for mobile/tablet
- Loading states

---

### **Home Page Component**
**File:** `src/routes/+page.svelte`

**Features:**
- Landing page with feature overview
- Navigation to RSVP manager
- Feature showcase cards
- Step-by-step guide

---

## **Usage Guide**

### **Adding a Guest**

1. Navigate to `/rsvp`
2. Click **"+ Add Guest"** button
3. Fill in the form:
   - **Name:** Required field
   - **Email:** Required, must be unique with @ and .
   - **Phone:** Optional, must be 10 digits if provided
   - **Status:** Select from dropdown
4. Click **"Save Guest"** to submit
5. Modal closes on success

### **Filtering Guests**

1. Use the filter buttons at the top:
   - **All:** Show all guests
   - **Pending:** Show guests with pending status
   - **Attending:** Show guests confirmed attending
   - **Declined:** Show guests who declined
2. Click a filter button to apply
3. Table updates instantly

### **Deleting a Guest**

1. Find the guest in the table
2. Click **"Delete"** button in the Actions column
3. Confirm the deletion
4. Guest is removed from the database

### **Viewing Statistics**

Statistics cards at the top show:
- **Total Guests:** All guests in system
- **Pending:** Awaiting response
- **Attending:** Confirmed attending
- **Declined:** Confirmed not attending

---

## **Troubleshooting**

### **Database Connection Refused**

**Problem:** `Error: Connection refused on 5432`

**Solution:**
```bash
# Start Docker
docker-compose up -d

# Check if running
docker ps

# View logs
docker-compose logs postgres
```

### **Prisma Migration Failed**

**Problem:** `Table already exists` error

**Solution:**
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or push schema
npx prisma db push
```

### **Email Validation Failing**

**Problem:** Valid email rejected

**Solution:** Email must:
- Contain `@` symbol
- Contain `.` after `@`
- No spaces before/after
- Example: `user@domain.com` ✅

### **Phone Validation Failing**

**Problem:** Valid phone rejected

**Solution:** Phone must:
- Be exactly 10 digits
- No dashes, spaces, or special characters
- Example: `9876543210` ✅
- Example: `98-765-4321` ❌

### **Duplicate Email Error**

**Problem:** `Email already exists`

**Solution:**
- Email already registered in database
- Use different email address
- Or delete existing guest first

### **Dev Server Won't Start**

**Problem:** Port 5173 already in use

**Solution:**
```bash
# Kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5173
kill -9 <PID>

# Then restart
npm run dev
```


## **Environment Variables**

**`.env.local`:**
```env
# PostgreSQL Database Connection
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/eventguests"
```

---

## **Development Commands**

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run check

# Watch for lint errors
npm run check:watch

# Generate Prisma client
npx prisma generate

# Open Prisma Studio (database GUI)
npx prisma studio

# View database schema
npx prisma db push --dry-run
```

---

## **Common Git Commands**

```bash
# Clone repository
git clone <repository-url>

# Create new branch
git checkout -b feature/your-feature

# Stage changes
git add .

# Commit changes
git commit -m "Add new feature"

# Push to remote
git push origin feature/your-feature

# Create pull request (on GitHub)
```

---

## **Performance Tips**

1. **Database Indexing:** Indexes on `status` and `email` for faster queries
2. **Lazy Loading:** Components load on demand
3. **Code Splitting:** SvelteKit automatically optimizes bundles
4. **Tailwind Purging:** Only used styles are included in production
5. **Caching:** Browser caching via Vite

---

## **Security Features**

✅ **Server-side Validation:** All data validated on backend
✅ **SQL Injection Prevention:** Prisma uses parameterized queries
✅ **CSRF Protection:** SvelteKit built-in
✅ **HTTPS Ready:** Configure for production
✅ **Input Sanitization:** HTML entities escaped
✅ **Email Uniqueness:** Database constraint prevents duplicates

---

## **Accessibility Features**

✅ **ARIA Labels:** All form fields have proper labels
✅ **Keyboard Navigation:** Fully keyboard accessible
✅ **Screen Reader Support:** Proper semantic HTML
✅ **Error Messages:** Clearly announced to screen readers
✅ **Color Contrast:** WCAG AA compliant
✅ **Focus Management:** Logical tab order

---

## **API Response Codes**

| Code | Meaning | Example |
|------|---------|---------|
| **200** | Success | Guest created successfully |
| **400** | Bad Request | Invalid email format |
| **404** | Not Found | Guest ID doesn't exist |
| **405** | Method Not Allowed | GET on POST-only endpoint |
| **500** | Server Error | Database connection failed |

---


## **Support & Resources**

- **SvelteKit Docs:** https://kit.svelte.dev
- **Prisma Docs:** https://www.prisma.io/docs
- **Tailwind Docs:** https://tailwindcss.com/docs
- **PostgreSQL Docs:** https://www.postgresql.org/docs
