import * as React from 'react';
import ReviewTitle from './ReviewTitle';
import ReviewBody from './ReviewBody';
import ReviewRating from './ReviewRating';
import MovieSelection from './MovieSelection';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import mainbg from '../../assets/mainbg2.png';
import MyAppbar from '../App/MyAppbar';

const Review = () => {

    const [movies, setMovies] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    
    React.useEffect(() => {
    loadMovies();
    }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/movies');

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setMovies(data);
    } catch (error) {
      console.error('Failed to load Movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const[selectedMovie, setSelectedMovie] = React.useState('');
  const[movieError, setMovieError] = React.useState(false);
  const[enteredTitle, setEnteredTitle] = React.useState('');
  const[titleError, setTitleError] = React.useState(false);
  const[enteredReview, setEnteredReview] = React.useState('');
  const[reviewError, setReviewError] = React.useState(false);
  const[selectedRating, setSelectedRating] = React.useState('');
  const[ratingError, setRatingError] = React.useState(false)
  const[submittedReview, setSubmittedReview] = React.useState(null);
  const [userID, setUserID] = React.useState(1);

  const handleSubmit = () => {
    let errorExist = false

    if (selectedMovie === ''){
      setMovieError(true);
      errorExist = true;
    } else {
      setMovieError(false);
    }
    if (enteredTitle === ''){
      setTitleError(true);
      errorExist = true;
      
    } else {
      setTitleError(false);
    }
    if (enteredReview === ''){
      setReviewError(true);
      errorExist = true
    } else {
      setReviewError(false);
    }
    if (selectedRating === ''){
      setRatingError(true);
      errorExist = true
    } else {
      setRatingError(false);
    }

    if (!errorExist){
      addReview();

      setSubmittedReview({
        movie:selectedMovie,
        title:enteredTitle,
        review:enteredReview,
        rating:selectedRating,

      });
      setEnteredTitle('')
      setSelectedMovie('')
      setEnteredReview('')
      setSelectedRating('')
    }
  };

  // added the async function to post the review to my sql table
  const addReview = async () => {
    
    const reviewData = {
      reviewTitle: enteredTitle.trim(),
      reviewContent: enteredReview.trim().substring(0, 200),
      reviewScore: parseInt(selectedRating),
      userID: userID,
      id: selectedMovie.id,
    };

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit review');
      }

      const result = await response.json();
      console.log('Review submitted:', result);

    } catch (error) {
      console.error('Error submitting review:', error);
  
    }
};
  
  //states declarations
  //constants and functions declarations

  return (
    <div>
        <Box
            sx={{
                  minHeight: '100vh',
                  width: '100%',
                  backgroundImage: `url(${mainbg})`,
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  backgroundAttachment: 'fixed',
                  backgroundPosition: 'center 60%',
                }}
          >
            <MyAppbar />
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                display: 'inline-block',
                mx: 'auto',
                p: 3,
                mt: 8,
                borderRadius: 2,
                backgroundColor: 'rgba(0, 0, 0, 0)',
              }}
            >
              <Typography
                variant="h2"
                align="center"
                sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#4c4c2c',
                  fontWeight: 'bold',
                  textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
                }}
              >
                ˖᯽ ݁˖Review a Movie˖᯽ ݁˖
              </Typography>
            </Box>
          </Box>
    {/* JSX block */}
    <Grid container spacing={1} direction= "column" alignItems = "center" >

      <Grid container spacing={2} direction="column" sx={{maxWidth:'50%',margin: '2rem auto 0', p: 4, boxShadow: 3, backgroundColor: 'rgba(255, 255, 255, 0.4)'}}>

        
        <Grid item>
          <Box sx={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px',color: 'black'}}>
          <ReviewTitle
          enteredTitle={enteredTitle}
          setEnteredTitle={setEnteredTitle}
          titleError={titleError}
          setTitleError={setTitleError}
          />
          </Box>
        </Grid>
        
        <Grid item>
          <Box sx={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px', color: 'black'}}>
          <MovieSelection 
          movies={movies} 
          selectedMovie={selectedMovie} 
          setSelectedMovie={setSelectedMovie} 
          movieError={movieError}
          setMovieError={setMovieError}
          />
          </Box>
        </Grid>

        <Grid item>
          <Box sx={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px', color: 'black'}}>
          <ReviewBody
          enteredReview={enteredReview}
          setEnteredReview={setEnteredReview}
          reviewError={reviewError}
          setReviewError={setReviewError}
          />
          </Box>
        </Grid>

        <Grid item>
          <ReviewRating
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
          ratingError={ratingError}
          setRatingError={setRatingError}
          />
        </Grid>

        <Grid item>
          <Button id="submit-button" variant="contained" onClick={handleSubmit} sx={{
              backgroundColor: '#b45370',    
              color: '#fff',                  
              '&:hover': {
              backgroundColor: '#ac4665ff',  
             }}}>Submit</Button>
        </Grid>

      </Grid>

      
    </Grid>
    {submittedReview && (
        <Grid container sx={{width:'fit-content', p: 2, boxShadow: 3, mt:2, ml: '25%',  backgroundColor: 'rgba(214, 133, 174, 0.5)'}}>
          <Typography id="confirmation-message" sx={{ mt: 4 }}>
            Your review has been received:<br />
            Review Title: {submittedReview.title}<br />
            Movie: {submittedReview.movie.name}<br />
            Review Body: {submittedReview.review}<br />
            Rating: {submittedReview.rating}
          </Typography>
        </Grid>
      )}
    </Box>
     

    </div>
  );
}

export default Review;
