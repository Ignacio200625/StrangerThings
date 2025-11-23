# STRANGER THINGS Explorer

> **Students Name**: Ignacio Martín Bravo and Alejandro Navarro Aparicio

We decide to make project from the netflix serie called "Stranger things.

It is a Web application developed with Vite and JavaScript that allows users to explore Stranger Things characters via a public API and manage episodes with ratings using a local API.

## Project Description
This project is a Single Page Application (SPA) built with Vite and vanilla JavaScript.  
The application consumes two APIs:

A public API to fetch characters:  
https://stranger-things-api.fly.dev/api/v1

A local API to access and update episodes:  
http://localhost:3000/episodes

With these APIs, users can search for characters, view their details, navigate through their episode lists, and rate episodes using a star system.


## Technologies Used

The project uses Vite as the development server and build tool, enabling ES module usage and fast file loading.  
The logic is implemented in vanilla JavaScript, organized in a modular structure.  
Styles are written in SCSS, utilizing variables, nesting, and media queries.  
Star icons are provided by the external Font Awesome library.  
Data is retrieved from REST APIs using fetch.

## Project Structure

/src
- api.js        : Handles all HTTP requests to the APIs
- app.js        : Manages rendering of characters, details, and episodes
- main.js       : Entry point of the application
- scss/
  - style.scss  : Main stylesheet
- assets/       : Fonts and images
- index.html    : Main HTML file
  
## Module Explanation

### 1. api.js

Handles all HTTP requests using fetch.  
Includes functions to get characters, get a character by ID, fetch episodes from the local API, and submit ratings to the local API.

### 2. app.js

Controls all dynamic rendering of the application:

- Character list  
- Character details  
- Episode list  
- Episode details  
- Rating submission  
- Average rating calculation  
- History updates using pushState  
- Visual effects and confirmation messages

### 3. main.js

Application entry point.  
Initializes the character list, activates real-time search, and handles browser history navigation (forward/back).

### 4. SCSS

Complete styles with Stranger Things theme.  
Includes:

- Color variables  
- Shadows and neon effects  
- Animated cards  
- Responsive design  
- Glitch and flicker animations  
- Modal episode styles

### 5. index.html

Base template where Vite injects the final script.  
Defines the search bar and the container where the SPA is rendered.

## How to Run the Project

### Install dependencies

```sh
npm install
```

### Run development server 

```sh
npm run dev 
```

### Starts the local api

In another terminal we start the local api:

```sh
json-server --watch episodes.json --port 3000
```

## Main Features

### Character Search

Search for characters by name in real time.

### Detail View

Each character displays information, photo, birth date, and a list of episodes they appear in.

### Episodes from Local API

Each episode includes title, season, number, date, description, and locally stored ratings.

### Star Ratings

Users can rate episodes from 1 to 5.
Ratings are saved to the local API and displayed visually as full, half, or empty stars.

### Project Goal

The project combines the use of external APIs, a local API with persistence, modular architecture (the code is organize in independent modules , each one with different responsibilities), SPA design  (Single page aplications , one html wich update its information in a dynamic way) without frameworks, and Vite as a development environment.
It is ideal for practicing fetch, module organization, UI state management, and advanced SCSS styling.


