import * as React from 'react';
import MyAppbar from '../App/MyAppbar';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Search = () => {
  const [searchTitle, setSearchTitle] = React.useState('');
  const [searchActor, setSearchActor] = React.useState('');
  const [searchDirector, setSearchDirector] = React.useState('');
  const [results, setResults] = React.useState([]);
  const [hasSearched, setHasSearched] = React.useState(false);


  const handleSearch = async () => {
  if (!searchTitle.trim() && !searchActor.trim() && !searchDirector.trim()) return;
  try {
    const res = await fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: searchTitle,
        actor: searchActor,
        director: searchDirector
      })
    });
    if (!res.ok) throw new Error(res.statusText);
    const movies = await res.json();
    setResults(movies);
    setHasSearched(true);
  } catch (err) {
    console.error('Search failed:', err);
    setHasSearched(true);
  }
};

  return (
    <div>
      <MyAppbar />
      {/* TODO: search page: do we need to put red if a field is empty at search, no right? */}
    <h1>Search Page</h1>

    
    <Grid container spacing={2} direction="row" sx={{maxWidth:'75%',margin: '2rem auto 0', p: 4, boxShadow: 3}}>

      <Grid item>
        <TextField
          id="search-title"
          label="Search by Title"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
        />
      </Grid>


      <Grid item>
        <TextField
          id="search-actor"
          label="Search by Actor"
          value={searchActor}
          onChange={(e) => setSearchActor(e.target.value)}
        />
      </Grid>

      <Grid item>
        <TextField
          id="search-director"
          label="Search by Director"
          value={searchDirector}
          onChange={(e) => setSearchDirector(e.target.value)}
        />
      </Grid>

      <Grid item>
        <Button id="search-button" variant="contained" onClick={handleSearch}>Submit</Button>
      </Grid>

    </Grid>

    
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        Search Results:
      </Typography>

      {hasSearched && results.length === 0 ? (
        <Typography>No results found.</Typography>
      ) : (
        results.map((movie, index) => (
          <Box
            key={index}
            mb={3}
            p={2}
            border={1}
            borderRadius={4}
            
          >
            <Typography variant="h6">Movie Title: {movie.title}</Typography>
            <Typography>Movie Director(s): {movie.directors}</Typography>
            <Typography>Average Rating: {movie.averageRating}</Typography>
            <Typography>Reviews:</Typography>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{movie.reviews}</pre>
          </Box>
        ))
      )}
    </Box>

    
    </div>
  );
}

export default Search;
