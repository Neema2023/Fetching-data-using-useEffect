# Fetching Data Using useEffect - Mini Shop

A React application developed for Week 9 of the Advanced Frontend Web Development module. This project demonstrates data fetching in React using `useEffect`, custom hooks, Axios, and React Router.

## Features

- **Service Layer:** Organized API functions using Axios.
- **Custom Hooks:** Reusable data-fetching hooks with `AbortController`.
- **Parallel Fetching:** Loads categories and featured products simultaneously using `Promise.all`.
- **URL State Management:** Syncs category and page filters with URL query parameters.
- **Add Product:** Adds new products using the DummyJSON API.
- **Delete Product:** Supports optimistic deletion with rollback on errors.

## Tech Stack

- React (Vite)
- React Router DOM
- Tailwind CSS v4
- Axios
- DummyJSON API

## Project Structure

```text
src/
├── api/
├── components/
├── hooks/
├── pages/
├── App.jsx
└── main.jsx
```

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/Neema2023/Fetching-data-using-useEffect.git
```

**2. Navigate to the project**

```bash
cd Fetching-data-using-useEffect
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open your browser at:

http://localhost:5173

## Notes

This project uses React's native `useEffect` for data fetching. DummyJSON simulates product creation and deletion, so changes are not permanently saved.

Future improvements may include TanStack Query for caching, request deduplication, and background data refreshing.

---

**Developed by Neema Zaninka**