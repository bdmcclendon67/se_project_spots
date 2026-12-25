# Spots — Interactive Photo-Sharing Application

## Overview

Spots is a responsive, interactive photo-sharing web application developed as part of the TripleTen Software Engineering program.

The application allows users to customize their profiles, share images, interact with photo cards, and manage their content through a REST API. The project demonstrates the integration of frontend development, asynchronous JavaScript, server-side data persistence, and modern development tools.

## Features

- Responsive layouts for desktop, tablet, and mobile devices
- Profile name and description editing
- Profile avatar customization
- Creation and deletion of photo cards
- Like and unlike functionality
- Full-size image preview modals
- Real-time form validation
- Loading states and duplicate submission prevention
- API integration and persistent user data
- Asynchronous error handling

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Object-Oriented Programming
- BEM Methodology
- REST API
- Fetch API
- Promises
- Webpack
- Babel
- PostCSS
- npm
- Git and GitHub
- GitHub Pages

## API Integration

The application communicates with a remote REST API through a dedicated Api class.

Supported HTTP methods include:

- GET — Retrieve user information and photo cards
- POST — Create new photo cards
- PATCH — Update profile information and avatar
- PUT — Like photo cards
- DELETE — Remove photo cards and likes

The application uses Promise.all() to retrieve initial user information and photo cards concurrently.

## Running the Project Locally

Clone the repository:

```bash
git clone https://github.com/bdmcclendon67/se_project_spots.git
```

Navigate to the project directory:

```bash
cd se_project_spots
```

Install dependencies:

```bash
npm install
```

Configure the required TripleTen API authorization credential before running the application.

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Deployment

The application is hosted using GitHub Pages.

[View the live application](https://bdmcclendon67.github.io/se_project_spots/)

## Design

The application was developed using design specifications provided through Figma.

[Sprint 9 Figma Design](https://www.figma.com/design/mXGZ6wZ4QPKx5KjpHX9QCV/Sprint-9-Project--Spots?node-id=0-1&p=f&t=Yds3gTE9llvikhD3-0)

## Project Pitch Video

[Sprint 9 Project Walkthrough](https://www.loom.com/share/2f1de17956604de5837cf0d662905c86) *LOOM DOES NOT ALLOW ME TO DOWNLOAD THE LINK, SO I HAD TO SHARE THIS LINK THAT ANYONE SHOULD BE ABLE TO ACCESS*

## Author

**Benjamin McClendon**

Software Engineering Student | TripleTen

[GitHub Profile](https://github.com/bdmcclendon67)