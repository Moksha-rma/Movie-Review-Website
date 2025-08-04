import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

const ReviewRating = ({selectedRating, setSelectedRating, ratingError,setRatingError}) => {

  //states declarations
  //constants and functions declarations
  const handleChange = (event) =>{
    const value = event.target.value;
    setSelectedRating(value);

    if (ratingError && value !== '') {
    setRatingError(false);
    }
  };

  return (
    <>
    
    {/* JSX block */}
      <FormControl>
      <FormLabel id="review-rating-label" sx={{ color: 'black' }}>Rating</FormLabel>
      <RadioGroup
        row
        id="review-rating"
        aria-labelledby="review-rating-label"
        name="controlled-radio-buttons-group"
        value={selectedRating}
        onChange={handleChange}
      >
        <FormControlLabel value="1" control={<Radio />} label="1" />
        <FormControlLabel value="2" control={<Radio />} label="2" />
        <FormControlLabel value="3" control={<Radio />} label="3" />
        <FormControlLabel value="4" control={<Radio />} label="4" />
        <FormControlLabel value="5" control={<Radio />} label="5" />
      </RadioGroup>
    </FormControl>

    {ratingError && (
        <Typography variant="body2" color="red">
          Select the rating
        </Typography>
      )}

    </>
  );
}

export default ReviewRating;
