import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

const MovieSelection = ({movies, selectedMovie, setSelectedMovie, movieError, setMovieError}) => {

  //states declarations
  //constants and functions declarations
  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedMovie(value);

    if (movieError && value !== '') {
    setMovieError(false);
    }
  };


  return (
    <>
    
    {/* JSX block */}
      <FormControl fullWidth>
        <InputLabel id="movie-select-label" sx={{color: 'black'}}>Select A Movie</InputLabel>
        <Select
          labelId = "movie-select-label"
          id="movie-select"
          value={selectedMovie}
          label="Select A Movie"
          onChange={handleChange}
          
        >
          {movies.map((movie) => (
            <MenuItem
              key={movie.id}
              value={movie}
              
            >
              {movie.name}
            </MenuItem>
          ))}
        </Select>

        {movieError && (
          <Typography variant="body2" color="red">
            Select your movie
          </Typography>
        )}
      </FormControl>


    </>
  );
}

export default MovieSelection;
