# Notes App

A simple React-based notes application that allows users to add, edit, and delete notes. Notes are managed via API calls to a backend service.

## Features

- **Add Notes:** Enter a title and content to create a new note.
- **Edit Notes:** Update the title and content of existing notes.
- **Delete Notes:** Remove notes from the list.
- **Responsive UI:** Clean and modern interface styled with CSS Grid and Flexbox.

## Technologies Used

- React 
- CSS
- API integration 

## Getting Started

### Prerequisites

- Node.js and npm installed
- FastAPI, sqlalchemy, uvicorn installed
- Backend API running (see `api.js` for endpoints)

### Installation

1. Clone the repository:
    ```sh
    git clone https://github.com/DivishKhanna/notes-app.git
    cd notes-app/app/frontend
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Start the development server:
    ```sh
    npm start
    ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  backend/
    database.py
    schemas.py
    models.py
    crud.py
    main.py
    requirements.txt
  frontend/
    public/
      index.html
      logo.svg
    src/
      api.js
      app.js
      app.css
```

## Usage

- Enter a note title and content, then click **Add Note**.
- Click **Edit** to modify a note, then **Update Note** to save changes.
- Click **Delete** to remove a note.

## Customization

- To change the site icon, replace `public/favicon.ico` and update the `<link rel="icon">` in `public/index.html`.
- Modify styles in `App.css` for a different look.



---


