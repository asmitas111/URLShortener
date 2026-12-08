# URL Shortener

A simple and efficient URL Shortener application built using **Node.js, Express.js, MongoDB, and Mongoose**. The application converts long URLs into shorter, easy-to-share links and redirects users to the original URLs when accessed.

## Tech Stack

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for handling HTTP requests and routing.
- **MongoDB** – NoSQL database for storing URL mappings.
- **Mongoose** – ODM library for MongoDB schema modeling and database operations.

## Features

- Convert long URLs into short, unique URLs.
- Generate unique short IDs for URL identification.
- Store original and shortened URLs in MongoDB.
- Redirect users to the original URL using the shortened URL.
- RESTful API architecture.
- Database integration using Mongoose.

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/url-shortener
```

Update the MongoDB connection string according to your database configuration.

### 4. Start the Server

```bash
npm start
```

For development:

```bash
npm run dev
```

The application will run at:

`http://localhost:8000`

## API Endpoints

### 1. Generate Short URL

**Endpoint:** `POST /url`

**Description:** Accepts a long URL and generates a shortened URL.

**Request Body:**

```json
{
  "url": "https://www.example.com/long-url"
}
```

**Sample Response:**

```json
{
  "id": "abc123"
}
```

### 2. Redirect to Original URL

**Endpoint:** `GET /:shortId`

**Description:** Redirects the user to the original URL associated with the provided short ID.

**Example:**

```text
http://localhost:8000/abc123
```

## Database Schema

The application uses a Mongoose schema to store URL information.

| Field | Description |
|---|---|
| `shortId` | Unique identifier for the shortened URL |
| `redirectURL` | Original URL |
| `visitHistory` | Tracks URL visit information |
| `createdAt` | Record creation timestamp |

*Adjust these fields to match your actual Mongoose model.*

## Project Structure

```text
URL-Shortener/
│
├── controllers/
├── models/
├── routes/
├── connect.js
├── index.js
├── .env
├── package.json
└── README.md
```

## Future Enhancements

- Custom URL aliases.
- URL expiration functionality.
- Click analytics and visit tracking.
- User authentication and personalized URL management.
- Rate limiting and URL validation.

## License

This project is open-source and available for learning and development purposes.
