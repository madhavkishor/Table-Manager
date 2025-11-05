Table-Manager

A dynamic, interactive data table with CRUD and export functionality. 
GitHub

Features

Create, Read, Update, Delete (CRUD) operations on table rows

Export data (e.g., to CSV, Excel)

Interactive UI with sorting, filtering, pagination

Built using modern stack (TypeScript, React/Next.js, etc.)

Customizable theme and component structure

Tech Stack
Layer	Technologies
Front-end	React / Next.js, TypeScript
Components	Custom hooks, theme management
Styles	CSS / CSS-in-JS (depending on theme)
Data export	CSV/Excel export functionality
Installation
git clone https://github.com/madhavkishor/Table-Manager.git
cd Table-Manager
npm install

Usage

Start the development server:

npm run dev


Open your browser at http://localhost:3000 (or whatever port is configured).

Use the table UI to add, edit, delete rows, and export your data.

Customize components or theme via the /components and /theme directories.

Structure overview
/app
/components
/hooks
/theme
/types
next.config.js
package.json
tsconfig.json


/components — contains reusable UI components for the table and its controls

/hooks — custom React hooks to manage state, data operations

/theme — theming files for styling and customization

/types — TypeScript type definitions

/app — main application logic and pages

Customization

Modify theme files under /theme to adjust colours, typography, spacing

Add or remove columns by editing the table component and types in /types

Replace the export logic if you need other formats (PDF, JSON)

Extend CRUD operations to integrate with a backend or API

Contribution

Contributions are welcome!

Fork the repository

Create a new branch (git checkout -b feature-youroption)

Make your changes, ensure types and linting pass

Submit a pull request

License

This project is open-source. (Check the repository for a LICENSE file to see which license applies.)
