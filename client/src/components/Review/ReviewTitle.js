import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';

const ReviewTitle = ({enteredTitle, setEnteredTitle, titleError, setTitleError}) => {

  //states declarations
  //constants and functions declarations
  const handleChange = (event) => {
    const value = event.target.value;
    setEnteredTitle(value);

    if (titleError && value !== '') {
    setTitleError(false);
    }
  }

  return (
    <>
    
    {/* JSX block */}
    <TextField 
      id="review-title" 
      label="Enter Review Title" 
      value={enteredTitle} 
      variant="outlined"
      onChange={handleChange}
      fullWidth
      InputLabelProps={{sx: { color: 'black' }}}

    />
    {titleError && (
        <Typography variant="body2" color="red">
          Enter your review title
        </Typography>
     )}

    </>
  );
}

export default ReviewTitle;
