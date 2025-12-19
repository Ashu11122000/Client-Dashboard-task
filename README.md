<<<<<<< HEAD
# Client-Dashboard
=======
# Mini Client Dashboard

npm create vite@latest client-dashboard
cd client-dashboard
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

## Setup

1. Clone the repository
2. Install dependencies:
   npm install
3. Start development server:
   npm run dev

## Tech Stack

- React (Vite)
- Tailwind CSS
- Fetch API

## Features

- User list dashboard
- User details modal
- Loading, error, and empty states
- Responsive UI
- Search users by name

## Approach

- Used functional components and hooks
- Separated API logic into service layer
- Handled UI states explicitly
- Focused on clean and readable UI

## Assumptions

- User status is mocked as API does not provide it
- No backend implementation required

## Improvements With More Time

- Pagination
- Accessibility improvements
- Unit tests
>>>>>>> bb514f8 (Initial commit)
