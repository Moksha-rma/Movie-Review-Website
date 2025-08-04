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

//Getting actors for mypage favourites
app.get('/api/actors', (req, res) => {
  const connection = mysql.createConnection(config);

  const sql = `
    SELECT 
      id, 
      first_name, 
      last_name 
    FROM actors;
  `;

  console.log('Executing SQL:', sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to fetch actors' });
    }

    console.log('Query results:', results);

    const actors = results.map(actor => ({
      actorID: actor.id,
      firstName: actor.first_name,
      lastName: actor.last_name,
    }));

    res.json(actors);
  });

  connection.end();
});

//Getting directors for mypage favourite
app.get('/api/directors', (req, res) => {
  const connection = mysql.createConnection(config);

  const sql = `
    SELECT 
      id, 
      first_name, 
      last_name 
    FROM directors;
  `;

  console.log('Executing SQL:', sql);

  connection.query(sql, (error, results) => {
    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to fetch directors' });
    }

    console.log('Query results:', results);

    const directors = results.map(director => ({
      directorID: director.id,
      firstName: director.first_name,
      lastName: director.last_name,
    }));

    res.json(directors);
  });

  connection.end();
});

//Posting user favourites to the db: 

app.post('/api/user_favourites', (req, res) => {
  const connection = mysql.createConnection(config);
  const { userID, movieID, actorID, directorID } = req.body;

  const sql = `
    INSERT INTO User_favourites (user_id, fav_movie_id, fav_actor_id, fav_director_id)
    VALUES (?, ?, ?, ?)
  `;

  connection.query(sql, [userID, movieID, actorID, directorID], (error, results) => {
    if (error) {
      console.error('Database error:', error.message);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'You have already selected your favourites.' });
      }
      return res.status(500).json({ error: 'Failed to save favorites' });
    }

    res.json({ message: 'Favorites saved successfully', id: results.insertId });
  });

  connection.end();
});

//updating the user_favourites: 
app.put('/api/user_favourites/:userID', (req, res) => {
  const connection = mysql.createConnection(config);
  const userID = req.params.userID;
  const { movieID, actorID, directorID } = req.body;

  const sql = `
    UPDATE User_favourites
    SET fav_movie_id = ?, fav_actor_id = ?, fav_director_id = ?
    WHERE user_id = ?
  `;

  connection.query(sql, [movieID, actorID, directorID, userID], (error, results) => {
    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to update favourites' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'No favourites found for this user to update' });
    }
    res.json({ message: 'Favourites updated successfully' });
  });

  connection.end();
});

//api get for user table 
app.get('/api/user-favourites/:userID', (req, res) => {
  const userID = req.params.userID;
  const connection = mysql.createConnection(config);

  const sql = `
    SELECT 
      user_id,
      m.name AS movieTitle,
      CONCAT(a.first_name, ' ', a.last_name) AS actor,
      CONCAT(d.first_name, ' ', d.last_name) AS director
    FROM User_favourites uf
    LEFT JOIN movies m ON uf.fav_movie_id = m.id
    LEFT JOIN actors a ON uf.fav_actor_id = a.id
    LEFT JOIN directors d ON uf.fav_director_id = d.id
    WHERE uf.user_id = ?
  `;

  

  connection.query(sql, [userID], (error, results) => {
    connection.end();

    if (error) {
      console.error('Database error:', error.message);
      return res.status(500).json({ error: 'Failed to fetch favourites' });
    }

    console.log('Query results:', results);

    const favourite = {
      userID: results[0].user_id,
      movieTitle: results[0].movieTitle,
      actor: results[0].actor,
      director: results[0].director};

    
    res.json(favourite);
  });
});

app.listen(port, () => console.log(`Listening on port ${port}`)); //for the dev version
