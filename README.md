# WanderLust

WanderLust is a full-stack accommodation listing web application where users can explore properties, create and manage listings, and share reviews.

Built using Node.js, Express.js, MongoDB, and EJS, the application includes user authentication, image uploads, reviews, and interactive maps.

## Live Demo

**Website:** https://wanderlust-web-lej2.onrender.com

## Features

- Browse all available accommodation listings and view individual listing details.
- Create, edit, and delete listings with owner-based authorization.
- Upload and manage listing images using Multer and Cloudinary.
- Preview existing images before uploading replacements.
- Add reviews with ratings and comments, and delete reviews with author-based authorization.
- User registration, login, and logout using Passport Local and Passport Local Mongoose.
- Secure password handling and session-based authentication.
- Redirect users to their originally requested page after successful login.
- Validate listing and review data using Joi.
- Display success and error notifications using session-based flash messages.
- Store user sessions in MongoDB using Connect-Mongo.
- Integrate Mapbox Geocoding API to convert listing locations into geographic coordinates.
- Display interactive maps with location markers on listing detail pages.
- Provide an interactive star-rating interface for reviews.
- Display listing categories and provide a tax-display toggle.
- Build dynamic pages using EJS templates and responsive layouts with Bootstrap.
- Organize application logic using MVC architecture with separate routes and controllers.

## Tech Stack

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Frontend:** EJS, HTML, CSS, JavaScript, Bootstrap

**Authentication:** Passport, Passport Local, Passport Local Mongoose

**Session Management:** Express Session, Connect-Flash, Connect-Mongo

**Image Upload and Storage:** Multer, Cloudinary

**Maps and Geolocation:** Mapbox SDK, Mapbox GL JS

**Validation and Utilities:** Joi, Method-Override, EJS-Mate, Font Awesome

**Deployment:** Render

## Getting Started

### Prerequisites

Make sure you have the following:

- Node.js and npm
- A MongoDB Atlas account
- A Cloudinary account
- A Mapbox access token

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shiv-bhole/wanderlust.git
   ```

2. Navigate to the project directory:

   ```bash
   cd wanderlust
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root directory.

5. Add the following environment variables to your `.env` file:

   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   ```

6. Replace the placeholder values with your own credentials.

7. Start the application:

   ```bash
   npm start
   ```

8. Open your browser and visit:

   ```text
   http://localhost:8080
   ```

## Project Structure

```text
wanderlust/
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── init/
│   ├── data.js
│   └── index.js
├── models/
├── public/
│   ├── css/
│   └── js/
│       ├── map.js
│       └── script.js
├── routes/
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   └── users/
├── cloudConfig.js
├── middleware.js
├── app.js
├── schema.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Screenshots

### Homepage

![Homepage](screenshots/homepage.png)

### Listing Details

![Listing Details](screenshots/listing-details.png)

### Signup

![Signup](screenshots/signup.png)

### Create Listing

![Create Listing](screenshots/create-listing.png)
