# Blogify Platform

This project is a modern, scalable blog platform designed and implemented as a solution to a frontend development challenge. The primary focus was on clean architecture, high code quality, and a strong emphasis on UI/UX details.

---

## ✨ Key Features

-   **Fully Responsive Design:** A user interface optimized for a seamless experience on mobile, tablet, and desktop devices.
-   **Post List with Pagination:** Displays a list of articles using a hybrid (SSR + CSR) pagination system for a fast initial load and smooth navigation.
-   **Post Details Page:** A dedicated page for each article to display its full content and related comments.
-   **Offline Capability (PWA):** Implemented as a Progressive Web App, allowing users to access previously viewed articles even when offline.
-   **Testing Suite:** Includes a set of component tests to ensure code stability and quality.
-   **Mock Data System:** Easily switch between real and mock data via an environment variable to speed up the development process.

---

## 🛠️ Tech Stack

-   **Framework:** **Next.js (React)** - To leverage Server-Side Rendering (SSR) and performance optimizations.
-   **Language:** **TypeScript** - For developing type-safe and maintainable code.
-   **UI Library:** **Material-UI (MUI)** - For rapidly building a professional and responsive user interface.
-   **API Communication:** **Axios** - For centralized and advanced management of network requests.
-   **PWA Functionality:** **Serwist** - A modern library compatible with the Next.js App Router for implementing the service worker and caching strategies.
-   **Testing:** **Jest** & **React Testing Library** - Industry-standard tools for writing component tests with a focus on user behavior.

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites
-   Node.js (v18 or higher)
-   npm or yarn

### Installation Steps
1.  First, clone the repository and navigate into the project directory.
2.  Install all project dependencies by running the command `npm install`.
3.  Create a file named `.env` in the project root and define the necessary environment 
    ```bash
    NEXT_PUBLIC_API_URL=https://api.realworld.io/api
    NEXT_PUBLIC_USE_MOCK_DATA=true
    ```
variables (such as the API URL and the mock data flag) according to the example file.

### Running the Application
-   **For Development Mode:**
    ```bash
    npm run dev
    ```
-   **For Production Mode (to test PWA):**
    ```bash
    npm run build
    npm start
    ```

---

## 🧪 Running Tests

This project includes component tests to ensure the correct functionality of various UI parts. These tests simulate and verify component rendering and user interactions.

To run the tests, use the following command:
```bash
npm test