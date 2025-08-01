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
      id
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

app.listen(port, () => console.log(`Listening on port ${port}`)); //for the dev version
