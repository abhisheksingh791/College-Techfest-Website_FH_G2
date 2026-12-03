# College TechFest Website

> **Repository:** `college-techfest-website`\
> **Description:** Team project for planning and building the college
> fest website.

A collaborative web-development project for designing, developing,
testing, and presenting a modern website for a college technical
festival. The website will help students discover the fest, explore
events, view the schedule, and register for activities.

------------------------------------------------------------------------

## Table of Contents

-   [Project Overview](#project-overview)
-   [Project Objectives](#project-objectives)
-   [Planned Website Features](#planned-website-features)
-   [Technology Stack](#technology-stack)
-   [Project Structure](#project-structure)
-   [Team Activities and Task Plan](#team-activities-and-task-plan)
-   [Database Plan](#database-plan)
-   [Database Schema](#database-schema)
-   [How to Run the Project](#how-to-run-the-project)
-   [GitHub Team Workflow](#github-team-workflow)
-   [Testing Checklist](#testing-checklist)
-   [Team Responsibilities](#team-responsibilities)
-   [Contribution Guidelines](#contribution-guidelines)
-   [Future Improvements](#future-improvements)

------------------------------------------------------------------------

## Project Overview

The **College TechFest Website** is a team-based project that
demonstrates the complete workflow of planning and building a college
technical-fest website. Team members will collaborate using Git and
GitHub, divide development tasks, create user-friendly pages, test the
website, and maintain project documentation.

The visual direction is a modern, high-contrast interface using a dark
navy base, lime accents, clear typography, responsive navigation, event
cards, and subtle interactions. The final design and content should
reflect the actual college fest.

## Project Objectives

1.  Build a clean, attractive, and responsive college fest website.
2.  Present fest information, technical events, schedules, and
    registration details in one place.
3.  Practise HTML, CSS, JavaScript, and collaborative development.
4.  Learn Git and GitHub repository management.
5.  Understand task planning, issue tracking, code reviews, and team
    communication.
6.  Plan how website data can be stored and managed using a database if
    a backend is added.
7.  Test the website on different screen sizes and browsers.

## Planned Website Features

  -----------------------------------------------------------------------
  Section / Feature                   Description
  ----------------------------------- -----------------------------------
  Home / Hero                         Fest name, tagline, date, venue,
                                      and a prominent call-to-action

  About                               Introduction to the fest, its
                                      purpose, and highlights

  Events                              Event cards with title, category,
                                      description, date, and registration
                                      link

  Schedule                            Day-wise or time-wise event
                                      schedule

  Registration                        Form for participant details and
                                      selected event

  Gallery                             Photos and highlights from the fest

  Contact                             Organising team contact details and
                                      enquiry form

  Navigation                          Responsive menu with links to the
                                      main sections and social accounts

  Footer                              College details, useful links, and
                                      social links

  Sharing                             Share the current page with the Web
                                      Share API or copy its link
  -----------------------------------------------------------------------

> These are planned features. Update this list as features are
> implemented or changed.

## Technology Stack

### Initial front-end version

-   **HTML5** --- page structure and content.
-   **CSS3** --- layout, responsive design, colours, and animations.
-   **JavaScript** --- navigation, form validation, and interactive
    behaviour.
-   **Git** --- version control.
-   **GitHub** --- remote repository, issues, branches, and pull
    requests.
-   **Visual Studio Code** --- recommended code editor.

### Optional full-stack extension

If the team implements server-side registration and an admin panel, it
may add:

-   **PHP** --- server-side application logic.
-   **MySQL** --- relational database.
-   **Apache / XAMPP** --- local development server.

The actual stack should be recorded here once the team finalises it. Do
not add backend configuration to the project unless the backend is
implemented.

## Project Structure

Suggested structure for the initial static website:

``` text
college-techfest-website/
│
├── index.html                 # Main landing page
├── README.md                  # Project documentation
│
├── assets/
│   ├── images/                # Logos, banners, event images
│   ├── icons/                 # Icons and small graphics
│   └── fonts/                 # Local font files (if used)
│
├── css/
│   ├── style.css              # Main styles
│   └── responsive.css         # Responsive layouts (optional)
│
├── js/
│   ├── main.js                # Navigation and UI interactions
│   └── validation.js          # Form validation (optional)
│
├── pages/                     # Additional HTML pages (optional)
│   ├── events.html
│   ├── schedule.html
│   └── contact.html
│
└── docs/
    ├── project-plan.md        # Scope, goals, and timeline
    ├── meeting-notes.md       # Team meeting records
    └── database-design.md     # ER diagram and schema notes
```

If the team chooses a PHP/MySQL backend, extend the structure like this:

``` text
college-techfest-website/
│
├── index.php                  # Application entry page
├── config/
│   └── database.php           # Database connection (never commit credentials)
│
├── includes/
│   ├── header.php
│   └── footer.php
│
├── actions/
│   ├── register.php           # Registration form handler
│   └── contact.php            # Contact form handler
│
├── admin/                     # Admin pages (access-controlled)
├── database/
│   ├── schema.sql             # Table definitions
│   └── sample-data.sql        # Optional demo records
│
├── assets/
├── css/
├── js/
├── docs/
└── README.md
```

Use the structure that matches the code actually present in the
repository. The optional backend folders do not need to be created for a
static-only submission.

## Team Activities and Task Plan

The project can be completed in the following phases. Create GitHub
Issues for individual tasks and assign each issue to one team member.

  -----------------------------------------------------------------------
  Phase                   Activity                Expected Output
  ----------------------- ----------------------- -----------------------
  1\. Planning            Decide fest purpose,    Project plan
                          target users, scope,    
                          pages, and features     

  2\. Research            Review college fest     Reference list
                          websites and collect    
                          design references       

  3\. UI/UX               Prepare sitemap,        Approved design
                          wireframes, colour      
                          palette, and page       
                          layout                  

  4\. Repository setup    Create GitHub           Shared repository
                          repository, README,     
                          folders, and team       
                          access                  

  5\. Front-end           Build page structure    Working page structure
  development             using HTML              

  6\. Styling             Add typography,         Styled website
                          colours, spacing,       
                          cards, and responsive   
                          layouts                 

  7\. Interactivity       Add menu behaviour,     Interactive website
                          scrolling, and          
                          client-side validation  

  8\. Backend/database    Design tables and       Data-backed forms
  (optional)              connect forms to the    
                          database                

  9\. Integration         Review and merge team   Integrated project
                          branches                

  10\. Testing            Check links, forms,     Test checklist
                          responsiveness, and     
                          browser behaviour       

  11\. Deployment         Publish the completed   Live website link
                          website                 

  12\. Presentation       Demonstrate features,   Final demonstration
                          workflow, and each      
                          member's contribution   
  -----------------------------------------------------------------------

### Suggested GitHub Issues

Create issues such as:

-   `[Planning] Finalise website requirements`
-   `[Design] Prepare homepage wireframe`
-   `[Frontend] Create responsive navigation`
-   `[Frontend] Build hero and About sections`
-   `[Frontend] Create event cards`
-   `[Frontend] Add fest schedule`
-   `[Frontend] Build registration form`
-   `[Testing] Test mobile and desktop layouts`
-   `[Documentation] Update README and project report`
-   `[Deployment] Publish the website`

Use labels such as `planning`, `design`, `frontend`, `backend`,
`database`, `testing`, `documentation`, and `good first issue`.

## Database Plan

### Does the initial website need a database?

A website made only with HTML, CSS, and JavaScript can display sample
event information without a database. A database becomes useful when the
team wants to save registrations, manage events, store schedules,
receive enquiries, or provide an admin dashboard.

For a full-stack extension, **MySQL** is a suitable relational database.
The following is a proposed design, not an assertion that the database
has already been created.

### Proposed database name

``` sql
college_techfest
```

### Proposed tables

  -----------------------------------------------------------------------
  Table                   Purpose                 Example fields
  ----------------------- ----------------------- -----------------------
  `users`                 Admin or organiser      `user_id`, `name`,
                          accounts                `email`,
                                                  `password_hash`, `role`

  `events`                Technical and           `event_id`, `title`,
                          non-technical events    `description`,
                                                  `category`, `venue`,
                                                  `event_date`,
                                                  `capacity`

  `registrations`         Student registrations   `registration_id`,
                          for events              `event_id`,
                                                  `participant_name`,
                                                  `email`, `phone`,
                                                  `college`,
                                                  `registered_at`,
                                                  `status`

  `schedule`              Event timetable         `schedule_id`,
                                                  `event_id`,
                                                  `start_time`,
                                                  `end_time`, `venue`

  `contact_messages`      Website enquiries       `message_id`, `name`,
                                                  `email`, `subject`,
                                                  `message`, `created_at`
  -----------------------------------------------------------------------

### Relationship overview

-   One event can have many registrations.
-   Each registration belongs to one event.
-   An event can have one or more schedule entries.
-   Admin users manage event and schedule information.
-   Contact messages are stored independently of event registrations.

``` text
EVENTS
  |
  | 1-to-many
  v
REGISTRATIONS

EVENTS
  |
  | 1-to-many
  v
SCHEDULE

USERS (admin / organiser)
  |
  | manages
  v
EVENTS and SCHEDULE

CONTACT_MESSAGES (independent enquiries)
```

### Example MySQL schema

The following is a starter schema. Review and adapt field lengths,
constraints, and business rules before using it in a live application.

``` sql
CREATE DATABASE IF NOT EXISTS college_techfest;
USE college_techfest;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'organiser') NOT NULL DEFAULT 'organiser',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    venue VARCHAR(150),
    event_date DATE,
    capacity INT,
    status ENUM('draft', 'published', 'completed')
        NOT NULL DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE registrations (
    registration_id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    participant_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    college VARCHAR(150),
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending', 'confirmed', 'cancelled')
        NOT NULL DEFAULT 'pending',
    CONSTRAINT fk_registration_event
        FOREIGN KEY (event_id) REFERENCES events(event_id)
        ON DELETE CASCADE,
    UNIQUE KEY uq_event_participant_email (event_id, email)
);

CREATE TABLE schedule (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    venue VARCHAR(150),
    CONSTRAINT fk_schedule_event
        FOREIGN KEY (event_id) REFERENCES events(event_id)
        ON DELETE CASCADE
);

CREATE TABLE contact_messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(180),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Sample database operations

``` sql
-- Add an event
INSERT INTO events (title, description, category, venue, event_date, capacity, status)
VALUES (
    'Web Development Challenge',
    'Build a responsive website within the given time.',
    'Technical',
    'Computer Lab 1',
    '2026-12-15',
    50,
    'published'
);

-- Display published events
SELECT event_id, title, category, event_date, venue
FROM events
WHERE status = 'published'
ORDER BY event_date;

-- Display registrations with their event names
SELECT
    r.registration_id,
    r.participant_name,
    r.email,
    e.title AS event_title,
    r.status
FROM registrations r
JOIN events e ON e.event_id = r.event_id
ORDER BY r.registered_at DESC;
```

### Database setup (optional backend)

1.  Install XAMPP or another local PHP/MySQL environment.
2.  Start Apache and MySQL.
3.  Open phpMyAdmin.
4.  Create or import the `college_techfest` database.
5.  Run the SQL from `database/schema.sql`.
6.  Configure the database connection locally.
7.  Test event listing and registration with sample data.

**Security requirements:**

-   Never commit database passwords, API keys, or private configuration
    files.
-   Keep local credentials in an ignored configuration file or
    environment variables.
-   Store passwords using a secure password-hashing function such as
    PHP's `password_hash()`.
-   Use prepared statements for database queries.
-   Validate data on the server, not only in browser JavaScript.
-   Protect admin pages with authentication and role checks.
-   Collect only the participant information that the project genuinely
    needs.

## How to Run the Project

### Option A: Static HTML/CSS/JavaScript

1.  Clone the repository:

    ``` bash
    git clone https://github.com/USERNAME/college-techfest-website.git
    ```

2.  Open the project folder:

    ``` bash
    cd college-techfest-website
    ```

3.  Open the folder in Visual Studio Code:

    ``` bash
    code .
    ```

4.  Open `index.html` in a browser, or use the VS Code Live Server
    extension.

### Option B: PHP/MySQL version

1.  Install and start Apache and MySQL using XAMPP.

2.  Place the project inside the XAMPP `htdocs` directory.

3.  Create the database and import the SQL schema.

4.  Update the local database configuration.

5.  Open the local project URL in your browser, for example:

    ``` text
    http://localhost/college-techfest-website/
    ```

The PHP/MySQL steps apply only after the backend has been implemented.

## GitHub Team Workflow

### 1. Clone the repository

``` bash
git clone https://github.com/USERNAME/college-techfest-website.git
cd college-techfest-website
```

### 2. Create a branch for your task

``` bash
git checkout -b feature/homepage
```

Use descriptive branch names, for example:

-   `feature/event-cards`
-   `feature/registration-form`
-   `fix/mobile-navigation`
-   `docs/update-readme`

### 3. Save and commit your work

``` bash
git add .
git commit -m "Add responsive homepage layout"
```

### 4. Push your branch

``` bash
git push -u origin feature/homepage
```

### 5. Create a Pull Request

1.  Open the repository on GitHub.
2.  Select **Compare & pull request**.
3.  Explain what you changed and mention the related Issue.
4.  Ask a teammate to review the code.
5.  Resolve feedback and merge after approval.

Avoid making all changes directly on the `main` branch. Pull the latest
changes before starting a new task:

``` bash
git checkout main
git pull origin main
```

## Testing Checklist

-   [ ] Website opens without errors.
-   [ ] Navigation links go to the correct sections or pages.
-   [ ] Layout works on mobile, tablet, and desktop.
-   [ ] Images load and have suitable alternative text.
-   [ ] Buttons and calls-to-action work.
-   [ ] Forms show useful validation messages.
-   [ ] Event and schedule information is accurate.
-   [ ] No broken links or missing assets.
-   [ ] Browser console has no unexpected errors.
-   [ ] If a backend exists, registration data is saved correctly.
-   [ ] If a database exists, invalid input and duplicate registrations
    are handled.
-   [ ] No passwords or secret configuration values are committed.

## Team Responsibilities

Assign one or more responsibilities to each member. Replace the sample
roles with actual names.

  -----------------------------------------------------------------------
  Role                    Responsibility          Assigned member
  ----------------------- ----------------------- -----------------------
  Project Coordinator     Track tasks, meetings,  To be assigned
                          deadlines, and          
                          integration             

  UI/UX Designer          Wireframes, visual      To be assigned
                          style, layout, and      
                          usability               

  Frontend Developer      HTML, CSS, JavaScript,  To be assigned
                          and responsive pages    

  Backend / Database      Server logic, database  To be assigned
  Developer               design, and form        
                          handling                

  Tester / Documentation  Test cases, bug         To be assigned
  Lead                    reports, README, and    
                          project report          
  -----------------------------------------------------------------------

One student can handle more than one role depending on team size.

## Contribution Guidelines

1.  Pick an Issue before starting a task.
2.  Create a separate branch for your work.
3.  Keep commits small and use meaningful commit messages.
4.  Do not overwrite another member's work without discussion.
5.  Test your changes before opening a Pull Request.
6.  Explain your changes clearly in the Pull Request.
7.  Update documentation when features or setup steps change.
8.  Never commit passwords, private keys, or personal participant data.

## Future Improvements

-   Admin dashboard for managing events and registrations.
-   Search and filter for events.
-   Registration confirmation and email notifications.
-   QR-code-based participant check-in.
-   Event capacity and registration reports.
-   Gallery and fest announcements.
-   Improved accessibility and performance.
-   Deployment with a custom domain.

------------------------------------------------------------------------

## Project Status

**Status:** In Progress

**Current stage:** Planning and initial repository setup.

Update this status as the team completes tasks. Remove this placeholder
and use a clear status such as `In Progress`, `Testing`, or `Completed`.

## Project Links

-   **GitHub Repository:**
    `https://github.com/USERNAME/college-techfest-website`
-   **Live Website:** Add deployment URL after publishing.
-   **Project Board:** Add GitHub Projects / task board URL.
-   **Design Reference:** Add Figma or design link if used.

## Acknowledgement

This project is developed collaboratively as a learning activity. Every
team member contributes to planning, design, development, testing,
documentation, or presentation.

**Built by the College TechFest Website Team.**
