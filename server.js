import mysql from 'mysql';
import config from './config.js';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(express.static(path.join(__dirname, "client/build")));

// API Routes
// TODO: Implement the following endpoints:
// GET /api/movies - retrieve all movies from database  
app.get('/api/movies', (req, res) => {
    const connection = mysql.createConnection(config);

    const sql = `
      SELECT 
        m.id,
        m.name, 
        m.year, 
        m.quality 
      FROM movies m;
    `;

    console.log('Executing SQL:', sql);

    connection.query(sql, (error, results, fields) => {
        if (error) {
            console.error('Database error:', error.message);
            return res.status(500).json({ error: 'Failed to fetch movie' });
        }

        console.log('Query results:', results);

        const movies = results.map(movie => ({
            id: movie.id,
            name: movie.name,
            year: movie.year,
            quality: movie.quality,
        }));

        res.json(movies);
    });

    connection.end();
});

// POST /api/reviews - create a new movie review
app.post('/api/reviews', (req, res) => {
  const {
    reviewTitle,
    reviewContent,
    reviewScore,
    userID,
    id
  } = req.body;

  // Validate required fields
  if (
    !id ||
    !reviewTitle ||
    !reviewContent ||
    !reviewScore ||
    !userID
  ) {
    return res.status(400).json({
      error: 'All fields (movieID, reviewTitle, reviewContent, reviewScore, userID) are required.'
    });
  }

  const connection = mysql.createConnection(config);

  const insertReviewSql = `
    INSERT INTO Review (
      reviewTitle,
      reviewContent,
      reviewScore,
      userID,
      movieID
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  const reviewData = [
    reviewTitle.trim(),
    reviewContent.trim().substring(0, 200),
    parseInt(reviewScore),
    parseInt(userID),
    parseInt(id)
  ];

  connection.query(insertReviewSql, reviewData, (error, result) => {
    connection.end();

    if (error) {
      console.error('Error inserting review:', error.message);
      return res.status(500).json({ error: 'Database insert error' });
    }

    res.status(201).json({
      message: 'Review successfully added!',
      reviewID: result.insertId
    });
  });
});

// POST /api/search - searching 
app.post('/api/search', (req, res) => {
  const { title, actor, director } = req.body;
  const connection = mysql.createConnection(config);

  let sql = `
    SELECT 
      m.id,
      m.name AS movieTitle,
      GROUP_CONCAT(DISTINCT CONCAT(d.first_name, ' ', d.last_name)) AS directors,
      AVG(r.reviewScore) AS avgRating,
      GROUP_CONCAT(DISTINCT r.reviewContent SEPARATOR '\n') AS reviews
    FROM movies m
    LEFT JOIN movies_directors md ON m.id = md.movie_id
    LEFT JOIN directors d ON md.director_id = d.id
    LEFT JOIN roles ro ON m.id = ro.movie_id
    LEFT JOIN actors a ON ro.actor_id = a.id
    LEFT JOIN Review r ON m.id = r.movieID
    WHERE 1 = 1
  `;

  const params = [];

  // Filter by title
  if (title) {
    sql += ` AND m.name = ?`;
    params.push(title.trim());
  }

  // Filter by actor
  if (actor) {
    const [firstName, ...rest] = actor.trim().split(' ');
    const lastName = rest.join(' ');
    sql += ` AND a.first_name = ? AND a.last_name = ?`;
    params.push(firstName, lastName);
  }

  // Filter by director
  if (director) {
    const [firstName, ...rest] = director.trim().split(' ');
    const lastName = rest.join(' ');
    sql += ` AND d.first_name = ? AND d.last_name = ?`;
    params.push(firstName, lastName);
  }

  sql += `
    GROUP BY m.id, m.name
    ORDER BY m.name
  `;

  connection.query(sql, params, (error, results) => {
    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to search movies' });
    }

    const movies = results.map(row => ({
      title: row.movieTitle,
      directors: row.directors || 'N/A',
      averageRating: row.avgRating !== null ? parseFloat(row.avgRating).toFixed(1) : 'N/A',
      reviews: row.reviews || 'No reviews'
    }));

    res.json(movies);
  });

  connection.end();
});

// Get api for user - mypage
app.get('/api/users', (req, res) => {
  const connection = mysql.createConnection(config);

  const sql = `
    SELECT 
      userID, 
      firstName, 
      lastName, 
      email, 
      phone, 
      dateOfBirth 
    FROM User;
  `;

  console.log('Executing SQL:', sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }

    console.log('Query results:', results);

    const users = results.map(user => ({
      userID: user.userID,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
    }));

    res.json(users);
  });

  connection.end();
});

app.listen(port, () => console.log(`Listening on port ${port}`)); //for the dev version
