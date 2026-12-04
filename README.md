# Railway Public High School, Pologround, Chattogram · Student Management System

A school website with a built-in **Student Management System**, made for CSE Project 250.

- **Frontend:** HTML, CSS, JavaScript (no framework)
- **Backend:** Go (standard library `net/http`)
- **Database:** SQLite (one file, created automatically, nothing to install)

> Student project, not the official school website. All students, parents, teachers, marks,
> phone numbers and emails are made-up demo data.

## How to run

You only need **Go 1.24 or newer** ([download](https://go.dev/dl/)).

```bash
cd backend
go run .
```

Then open **http://localhost:8080** in your browser.

The first time it runs, the server creates `backend/data/school.db`, makes the tables from
`database/schema.sql` and loads the demo data from `database/seed.sql`.
To start again with fresh demo data, stop the server, delete the `backend/data` folder and run it again.

**Logins** (click **Login** at the top right of the home page):

| Who | ID | Password |
|---|---|---|
| Student | roll number, e.g. `090201` | the same roll number, e.g. `090201` (students can change it after logging in) |
| Teacher / admin | `admin` | `admin123` |

> **After `git pull`, restart the server** (Ctrl+C, then `go run .` again). Go does not reload new
> code by itself, so new features such as the student login won't work until you restart it.
>
> If an old copy is still running in the background, the new one starts on the next free port
> (8081, 8082 ...). The terminal shows the address to open. To stop the old copy, restart the
> computer, or on Windows run `taskkill /F /IM rphs.exe`.

With Docker instead: `docker compose up --build`, then open http://localhost:8080

> Open the site through the Go server (http://localhost:8080). If you open `index.html` with
> Live Server or by double-clicking it, the pages load but no data appears, because the data
> comes from the Go backend.

## What's on the website

**Home page** (`index.html`)
- Hero with the school picture in the background, latest notices and live numbers
- **About Us**, **Academics** (classes 3–10, subjects, grading system), **Teachers**,
  **Admission** (steps, dates and an enquiry form), **Notice** board (with category filter) and **Contact** (form)
- **Check result:** type a roll number (for example `090103`) to see the marksheets of previous exams
- **Visitor counter** in the footer (each browser is counted once a day)

**Student portal** (`login.html` → `student.html`)
- Every student logs in with their roll number. The first password is the roll number too
- Shows the student's own details (parents, blood group, date of birth, phone, address)
- Marksheets of every previous exam with grade, GPA and class position, plus a GPA progress bar
- Change password (at least 6 characters), print the marksheet

**Student Management System for teachers** (`login.html` → `dashboard.html`)
- Overview: number of students, average GPA, pass rate, GPA chart per class, grade distribution and blood groups
- Students: filter by class and section, search by name, roll, parent name or blood group
- Student profile: father's and mother's name, blood group, date of birth, phone, address,
  and the marksheet, grade, GPA and class position of each previous exam
- Add, edit and delete students, edit marks (grades update while you type), print a marksheet
- Post and delete notices, and read admission enquiries and contact messages sent from the home page

