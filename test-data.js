// Sample API Test Data
// You can use this data to test the API endpoints

// 1. Register a new user
const newUser = {
  "username": "musiclover123",
  "email": "musiclover@example.com",
  "password": "SecurePass123"
};

// 2. Login user
const loginData = {
  "login": "musiclover@example.com",
  "password": "SecurePass123"
};

// 3. Create songs (use after getting JWT token from login)
const sampleSongs = [
  {
    "title": "Bohemian Rhapsody",
    "artist": "Queen",
    "album": "A Night at the Opera",
    "genre": "Rock",
    "duration": 355,
    "releaseYear": 1975,
    "rating": 5.0,
    "lyrics": "Is this the real life? Is this just fantasy?...",
    "isExplicit": false,
    "tags": ["classic", "opera", "legendary"]
  },
  {
    "title": "Shape of You",
    "artist": "Ed Sheeran",
    "album": "÷ (Divide)",
    "genre": "Pop",
    "duration": 233,
    "releaseYear": 2017,
    "rating": 4.5,
    "lyrics": "The club isn't the best place to find a lover...",
    "isExplicit": false,
    "tags": ["romantic", "upbeat", "dancehall"]
  },
  {
    "title": "Old Town Road",
    "artist": "Lil Nas X",
    "album": "7 EP",
    "genre": "Country",
    "duration": 113,
    "releaseYear": 2019,
    "rating": 4.0,
    "isExplicit": false,
    "tags": ["viral", "country-rap", "meme"]
  },
  {
    "title": "Billie Jean",
    "artist": "Michael Jackson",
    "album": "Thriller",
    "genre": "Pop",
    "duration": 294,
    "releaseYear": 1983,
    "rating": 5.0,
    "lyrics": "Billie Jean is not my lover...",
    "isExplicit": false,
    "tags": ["classic", "dance", "80s"]
  },
  {
    "title": "HUMBLE.",
    "artist": "Kendrick Lamar",
    "album": "DAMN.",
    "genre": "Hip-Hop",
    "duration": 177,
    "releaseYear": 2017,
    "rating": 4.8,
    "isExplicit": true,
    "tags": ["rap", "conscious", "grammy"]
  }
];

// API Testing Instructions:
/*
1. Start the server: npm run dev

2. Test endpoints using curl, Postman, or any HTTP client:

POST http://localhost:3001/api/auth/register
Body: newUser (from above)

POST http://localhost:3001/api/auth/login  
Body: loginData (from above)
Response will include: { success: true, data: { user, token } }

Copy the token and use it for authenticated requests:

POST http://localhost:3001/api/songs
Headers: Authorization: Bearer YOUR_TOKEN_HERE
Body: Any song from sampleSongs array

GET http://localhost:3001/api/songs
GET http://localhost:3001/api/songs?genre=Pop
GET http://localhost:3001/api/songs?search=love
GET http://localhost:3001/api/songs/:songId

PUT http://localhost:3001/api/songs/:songId
Headers: Authorization: Bearer YOUR_TOKEN_HERE
Body: { "rating": 5.0 }

DELETE http://localhost:3001/api/songs/:songId
Headers: Authorization: Bearer YOUR_TOKEN_HERE

POST http://localhost:3001/api/songs/:songId/stream
*/

module.exports = {
  newUser,
  loginData,
  sampleSongs
};
