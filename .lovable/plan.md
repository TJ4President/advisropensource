

# Authentication, Idea Saving & Version History

## Overview

Add email/password authentication with user profiles, persist pitch ideas and board responses to the database, and allow users to view version history of each idea's iterations.

## Database Schema

### 1. `profiles` table
- `id` (uuid, PK, references auth.users)
- `display_name` (text, nullable)
- `company` (text, nullable)
- `avatar_url` (text, nullable)
- `created_at` (timestamptz)

Trigger: auto-create profile row on user signup.

### 2. `ideas` table
- `id` (uuid, PK)
- `user_id` (uuid, references auth.users, NOT NULL)
- `title` (text) — auto-generated short label from pitch text
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### 3. `idea_versions` table
- `id` (uuid, PK)
- `idea_id` (uuid, references ideas)
- `version_number` (int, NOT NULL)
- `pitch_text` (text, NOT NULL)
- `responses` (jsonb) — stores all 5 director responses as `{directorId: response}`
- `created_at` (timestamptz)

RLS on all tables: users can only read/write their own data.

## New Pages & Components

### Auth page (`/auth`)
- Email/password login + signup form
- Matches the dark cinematic aesthetic
- Redirects to `/` on success

### Profile/Dashboard page (`/dashboard`)
- Shows saved ideas as a list with titles and timestamps
- Click an idea → expand to see all versions (version history)
- Click a version → view that session's full board results
- "New Session" button → goes to input phase
- Profile settings: edit display name, company

### Auth context
- `AuthProvider` wrapping the app
- Provides `user`, `signOut`, `loading` state
- Guards `/dashboard` behind auth

## Changes to Existing Flow

### AdvisoryBoard
- After results phase completes, if user is logged in: auto-save the idea + responses to the database
- If "Run Again With Changes" is used on the same idea, create a new version under the same `ideas` row
- If not logged in: flow works as before (localStorage usage count)

### InputPhase
- Add small "Sign in to save" link if not authenticated
- Show user avatar + name in corner if authenticated

### ResultsPhase
- Show "Saved ✓" indicator for logged-in users
- "View Past Sessions" link → `/dashboard`

### Navigation
- Subtle top-right corner: Sign In button (guest) or avatar dropdown (authenticated) with Profile / Dashboard / Sign Out

## Technical Details

- 1 migration for all 3 tables + trigger + RLS policies
- `AuthProvider` component using `onAuthStateChange` + `getSession`
- Supabase client queries for CRUD on ideas/versions
- Usage count for free tier: query `idea_versions` count instead of localStorage when logged in

## Implementation Order

1. Database migration (tables, trigger, RLS)
2. Auth context provider + auth page
3. Navigation bar with auth state
4. Save logic in AdvisoryBoard (auto-save after results)
5. Dashboard page with idea list + version history
6. Wire up "Run Again" to create new versions under same idea

