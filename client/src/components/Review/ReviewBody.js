import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';

const ReviewBody = ({enteredReview, setEnteredReview, reviewError, setReviewError}) => {

  //states declarations
  //constants and functions declarations
  const handleChange = (event) => {
    const value = event.target.value;
    setEnteredReview(value);

    if (reviewError && value !== '') {
    setReviewError(false);
    }
  };
  
  return (
    <>
    
    {/* JSX block */}
    
      <TextField
            id="review-body"
            label="Your Review"
            placeholder="Write Your Review"
            value={enteredReview} 
            inputProps={{ maxLength: 200 }}
            onChange={handleChange}
            multiline
            fullWidth
            InputLabelProps={{sx: { color: 'black' }}}
          />
          {reviewError && (
            <Typography variant="body2" color="red">
              Enter your review
            </Typography>
        )}


    </>
  );
}

export default ReviewBody;
