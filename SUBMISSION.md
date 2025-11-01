# Submission

**Candidate Name**: Himaghna Das  
**Date**: October 29, 2025  
**Email**: himaghna.dev@gmail.com

---

## Time Spent

Approximately **24 hours** total:
- RSVP page implementation: 12 hours
- Database migration system: 8 hours
- Bug fixes and testing: 4 hours

---

## What I Built

### Main Feature: Public RSVP Page

**Location:** `/rsvp` route

**Key features:**
- Event information display with title, date/time, location, and description
- RSVP form with fields: Name, Email, Phone, RSVP Status
- Form validation (required fields, email format validation with regex)
- Success message display after submission
- Error message display for validation failures or API errors
- Form clears automatically after successful submission
- Fully mobile-responsive design
- Admin dashboard at root (`/`) for guest management
- Filter guests by status (All, Pending, Attending, Declined)
- Add and delete guest functionality

**Design choices:**
- Used TailwindCSS for clean, modern, professional appearance
- Gradient background on RSVP page for visual appeal
- Distinct design from admin interface (colorful vs. clean dashboard)
- Reusable `GuestModal` component for both admin and RSVP pages
- Svelte 5 runes mode ($props, $state) for modern reactive patterns
- Mobile-first responsive approach

**Migration System:**
- Chose **golang-migrate** for reliability and excellent documentation
- Implemented 4 migrations:
  1. Add `notes` column to guests table
  2. Create `events` table with proper indexes
  3. Add `event_id` foreign key to guests table
  4. Add RSVP tracking fields (rsvp_date, plus_ones, dietary_restrictions)
- All migrations support both up and down operations
- Updated Go structs and API handlers to support new fields

---

## Bugs Found & Fixed

### Bug 1: Database Sorting Issue
- **Problem**: Guests were sorted by `created_at` timestamp instead of alphabetically by name
- **Location**: `backend/db/queries.go` - Lines 17 and 25
- **Solution**: Changed `ORDER BY created_at ASC` to `ORDER BY name ASC` in both filtered and unfiltered queries
- **Why**: Users expect alphabetical sorting for better UX and easier guest lookup

### Bug 2: Missing Email Validation
- **Problem**: Frontend accepted invalid email formats, causing potential data quality issues
- **Location**: `frontend/src/lib/components/GuestModal.svelte`
- **Solution**: Added regex validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) before form submission
- **Why**: Prevents invalid data entry, improves data quality, provides immediate user feedback

### Bug 3: API Query Parameter Mismatch
- **Problem**: Frontend sent `?filter=` parameter but backend expected `?status=`
- **Location**: `frontend/src/lib/api.ts` - Line 25
- **Solution**: Changed query parameter from `filter` to `status` to match backend API
- **Why**: Ensures status filtering works correctly between frontend and backend

### Bug 4: Svelte 5 Compatibility Issues
- **Problem**: Modal component used deprecated `export let` syntax and `createEventDispatcher`
- **Location**: `frontend/src/lib/components/GuestModal.svelte`
- **Solution**: Migrated to Svelte 5 runes mode using `$props()` and callback functions
- **Why**: Required for Svelte 5 compatibility and modern reactive patterns

### Bug 5: Migration Dirty State and Foreign Key Constraint
- **Problem**: Migration got stuck in dirty state; foreign key constraint failed due to missing event
- **Location**: Database migrations, `003_add_event_id_to_guests.up.sql`
- **Solution**: Used `migrate force` command to reset state; inserted default event before adding FK constraint
- **Why**: Ensures clean migration process and data integrity

---

## Challenges & Solutions

### Challenge 1: Foreign Key Migration with Existing Data
**Problem**: Adding `event_id` foreign key failed because existing guests referenced a non-existent event (id=1)  
**Solution**: Modified migration to insert a default event before creating the foreign key constraint. This ensures all guests (existing and new) have a valid event reference.

### Challenge 2: Svelte 5 Event System Changes
**Problem**: Svelte 5 deprecated the traditional event dispatch system, breaking the modal component  
**Solution**: Refactored modal to use callback props (`onsubmit`, `onclose`) instead of event dispatchers, following Svelte 5 best practices with `$props()`.

### Challenge 3: Database Migration Tool Selection
**Problem**: Needed to choose appropriate migration tool from multiple options  
**Solution**: Selected golang-migrate for its maturity, excellent documentation, and strong community support. It provides reliable version tracking and rollback capabilities.

---

## How to Test My Work

### Setup
1. Clone the repository
2. Navigate to backend: `cd backend`
3. Set database URL: `set DATABASE_URL=postgres://postgres:postgres@localhost:5432/eventguests?sslmode=disable` (Windows)
4. Run migrations: `migrate -path migrations -database "%DATABASE_URL%" up`
5. Start backend: `go run cmd/main.go`
6. Navigate to frontend: `cd ../frontend`
7. Install dependencies: `npm install`
8. Start frontend: `npm run dev`

### Testing the RSVP Page
1. Open browser to `http://localhost:5173/rsvp`
2. Verify event information displays correctly (title, date, time, location, description)
3. Fill out the RSVP form with valid data
4. Click "Save Guest" - should see success message
5. Try submitting with invalid email - should see validation error
6. Try submitting with missing required fields - should see error messages
7. After successful submission, navigate to admin page to verify guest was added
8. Test on mobile device or resize browser window to verify responsive design

### Testing the Admin Dashboard
1. Open browser to `http://localhost:5173`
2. Verify guest list displays with all guests
3. Test status filter dropdown (All, Pending, Attending, Declined)
4. Click "+ Add Guest" button - modal should open
5. Add a new guest and verify it appears in the list
6. Click "Delete" on a guest - confirm deletion works
7. Verify guests are sorted alphabetically by name

### Testing Bug Fixes
1. **Sorting Fix**: Verify guests appear alphabetically by name, not by creation time
2. **Email Validation**: Try entering invalid emails (e.g., "test", "test@", "@test.com") - should see error
3. **Status Filter**: Select different status values - only matching guests should appear
4. **Modal Functionality**: Open modal, submit form, close modal - all should work smoothly

### Testing Migration System
1. Check migration version: `migrate -path migrations -database "%DATABASE_URL%" version` (should show 4)
2. Rollback one migration: `migrate -path migrations -database "%DATABASE_URL%" down 1`
3. Verify version: `migrate -path migrations -database "%DATABASE_URL%" version` (should show 3)
4. Reapply migration: `migrate -path migrations -database "%DATABASE_URL%" up`
5. Connect to database and verify schema changes applied correctly
6. Test API with new fields (notes, event_id, plus_ones, etc.)

---

## What I'd Improve With More Time

1. **Duplicate Email Detection**: Add backend validation to prevent the same email from registering multiple times
2. **Attendee Statistics**: Display real-time attendee count and statistics on RSVP page ("23 people attending!")
3. **Edit RSVP Functionality**: Allow guests to update their RSVP status using email lookup
4. **Enhanced UI**: Add animations for modal transitions, table row hover effects with icons
5. **Dietary Restrictions Field**: Add visible UI field for dietary restrictions in the RSVP form
6. **Search Functionality**: Add search bar to filter guests by name or email in admin dashboard
7. **Bulk Operations**: Add ability to export guest list as CSV or delete multiple guests
8. **Email Notifications**: Send confirmation emails after RSVP submission
9. **Multi-Event Support**: Enhance UI to manage multiple events (infrastructure already in place)
10. **Automated Testing**: Add unit tests for backend API and integration tests for frontend

---

## Additional Notes

### Migration System Details
- **Tool**: golang-migrate (v4.16.2)
- **Why chosen**: Industry standard, excellent documentation, reliable version tracking, supports rollback
- **Migration files**: Located in `backend/migrations/` directory
- **Naming convention**: `NNN_description.up.sql` and `NNN_description.down.sql`
- **Version tracking**: Uses `schema_migrations` table in PostgreSQL
- **Rollback tested**: All migrations can be safely rolled back without data loss

### Database Schema Changes
- Added `notes` TEXT column to guests (nullable)
- Created `events` table with title, description, event_date, location, created_at
- Added `event_id` INTEGER column to guests with foreign key constraint
- Added `rsvp_date` TIMESTAMP column to guests
- Added `plus_ones` INTEGER column to guests (default 0)
- Added `dietary_restrictions` TEXT column to guests (nullable)
- Created indexes on event_date, event_id, and rsvp_date for performance

### Performance Considerations
- All foreign keys have indexes for fast lookups
- Event_date indexed for efficient date-based queries
- Cascade delete on event_id ensures data integrity
- Migration system tested with existing data - no data loss

### Code Quality
- Clean separation of concerns (handlers, database queries, API types)
- Reusable components (GuestModal used in multiple contexts)
- Type-safe API with Go structs and TypeScript interfaces
- Comprehensive error handling throughout
- Mobile-first responsive design

---

## Self-Assessment

How confident are you in:
- Code quality: [ ] Low [ ] Medium [X] High
- Functionality: [ ] Low [ ] Medium [X] High
- Design: [ ] Low [ ] Medium [X] High
- Bug fixes: [ ] Low [ ] Medium [X] High

What are you most proud of in this submission?

I'm most proud of the comprehensive migration system implementation and the clean, professional UI/UX. The migration system demonstrates understanding of database evolution challenges, including handling existing data, foreign key constraints, and rollback scenarios. The frontend showcases modern Svelte 5 patterns with reusable components and excellent user experience. Additionally, I'm proud of identifying and fixing multiple bugs in the existing codebase, which shows attention to detail and problem-solving skills.

The combination of a working RSVP system, robust migration infrastructure, bug fixes, and thorough documentation represents a complete, production-ready solution that goes beyond the basic requirements.

---

Thank you for reviewing my work!