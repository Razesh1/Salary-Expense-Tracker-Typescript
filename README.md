# Salary Expense Tracker

A web-based salary and expense tracking application built with React, TypeScript, and Vite. It helps users manage their monthly salary, record expenses, and monitor their remaining balance.

## Live Demo

[View Salary Expense Tracker](https://salary-tracker-amber.vercel.app/)

## Features

- **Monthly Salary Management:** Add and manage salary information for individual months.
- **Expense Management:** Add, edit, and delete expenses.
- **Expense Categorization:** Organize expenses into categories such as Food, Transport, Utilities, Entertainment, Health, and Other.
- **Monthly Expense Tracking:** Navigate between months and view expenses for each selected month.
- **Financial Summary:** Calculate total expenses and remaining salary automatically.
- **Category-wise Breakdown:** View spending distribution across expense categories.
- **Persistent Storage:** Save salary and expense information using browser LocalStorage.

## Technologies Used

- React
- TypeScript
- JavaScript
- Vite
- CSS
- HTML
- Browser LocalStorage

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd YOUR_PROJECT_DIRECTORY
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks code quality using ESLint |
| `npm run typecheck` | Checks TypeScript types |
| `npm run preview` | Previews the production build locally |

## Data Storage

The application currently uses browser LocalStorage to persist salary and expense records.

Data is stored locally in the user's browser and is not synchronized across different devices or browsers.

## Deployment

The application is deployed using Vercel.

Live URL: https://salary-tracker-amber.vercel.app/

## Future Improvements

- Backend integration using Node.js and Express.js.
- PostgreSQL database integration.
- User authentication and authorization.
- Cloud-based data persistence.
- Expense search, filtering, and pagination.
- Automated testing.

## Author

**Rajesh Thapa**

GitHub: [Razesh1](https://github.com/Razesh1)