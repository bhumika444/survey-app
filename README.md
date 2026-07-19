# Survey Application

A lightweight, efficient full-stack survey management application built with Vite and Express. This project was developed as an assignment for Waterlily, focusing on clean architecture and ease of deployment.

## Project Overview
The application enables users to manage survey workflows, including creating surveys, capturing responses, and handling basic authentication. It is optimized for rapid development and straightforward testing.

## Technical Stack & Dependencies

### Frontend
*   **Core Framework:** React (via Vite for optimized build performance and hot module replacement).
*   **Key Dependencies:** 
    *   `react` / `react-dom`

### Backend
*   **Runtime & Server:** Node.js with Express.
*   **Database:** SQLite (using the `sqlite3` or `better-sqlite3` driver) for a zero-configuration, file-based database.
*   **Key Dependencies:**
    *   `express`
    *   `sqlite3` (or your specific SQLite wrapper)
    *   `cors` (for handling cross-origin requests between Vite and Express)

## Design Choices & Trade-offs
*   **Performance:** Vite was selected for the frontend to ensure a fast developer experience and efficient build times.
*   **Simplicity:** SQLite was chosen as the database solution to minimize setup overhead—allowing for immediate cloning and running of the application without external database dependencies.
*   **Architecture:** The current API design emphasizes a minimal RESTful approach (`/survey`, `/responses`, `/auth`), keeping endpoints distinct and focused on their respective domains.

## Future Roadmap
To further improve scalability and robustness, the following enhancements are planned:
*   **Schema Normalization:** Refactoring the database schema to better separate `surveys`, `questions`, and `answers` for improved relational integrity.
*   **Validation Layer:** Implementing strict data validation (e.g., using Joi or Zod) on all incoming request payloads.
*   **Enhanced Security:** Moving from basic auth to more robust token-based authentication (e.g., JWT).

## Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/bhumika444/survey-app](https://github.com/bhumika444/survey-app)
   cd survey-app
```markdown
* [Assignment Walkthrough & Demo Video](https://drive.google.com/file/d/1_Exjvhw4DmDvn9vHnMQwML-3sqcncT46/view?usp=drive_link)
