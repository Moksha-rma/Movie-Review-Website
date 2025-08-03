import * as React from 'react';
import MyAppbar from '../App/MyAppbar';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import mainbg from '../../assets/mainbg2.png';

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
      
      {/* TODO: search page: do we need to put red if a field is empty at search, no right? */}
          <Box
            sx={{
                  minHeight: '100vh',
                  width: '100%',
                  backgroundImage: `url(${mainbg})`,
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  backgroundAttachment: 'fixed',
                  backgroundPosition: 'center top',
                }}
          >
            <MyAppbar />
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              mt: 1, 
            }}
          >
            <Box
              sx={{
                display: 'inline-block',
                mx: 'auto',
                p: 3,
                mt: 12,
                borderRadius: 2,
                backgroundColor: 'rgba(0, 0, 0, 0)',
              }}
            >
              <Typography
                variant="h2"
                align="center"
                sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#e47d9cff',
                  fontWeight: 'bold',
                  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.7)',
                }}
              >
                ˖᯽ ݁˖Search˖᯽ ݁˖
              </Typography>
            </Box>
          </Box>
        

    
    <Grid container spacing={2} direction="row" justifyContent="center" alignItems="center" textAlign="center"
     sx={{maxWidth:'75%',margin: '2rem auto 0', p: 4, boxShadow: 3, backgroundColor: 'rgba(255, 255, 255, 0.4)',}}>

      <Grid item>
        <TextField
          id="search-title"
          label="Search by Title"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          sx={{
                input: { backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px', color: 'black' },
                label: { color: 'black' },
          }}
        />
      </Grid>


      <Grid item>
        <TextField
          id="search-actor"
          label="Search by Actor"
          value={searchActor}
          onChange={(e) => setSearchActor(e.target.value)}
          sx={{
                input: { backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px', color: 'black' },
                label: { color: 'black' },
          }}
      />
      </Grid>

      <Grid item>
        <TextField
          id="search-director"
          label="Search by Director"
          value={searchDirector}
          onChange={(e) => setSearchDirector(e.target.value)}
          sx={{
                input: { backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px', color: 'black' },
                label: { color: 'black' },
          }}
        />
      </Grid>

      <Grid item>
        <Button id="search-button" variant="contained" onClick={handleSearch} 
        sx={{
              backgroundColor: '#b45370',    
              color: '#fff',                  
              '&:hover': {
              backgroundColor: '#ac4665ff',  
             },
        }}>Search</Button>
      </Grid>

    </Grid>

    <Grid container spacing={2} direction="column"
     sx={{maxWidth:'75%',margin: '2rem auto 0', p: 4, boxShadow: 3, backgroundColor: 'rgba(255, 255, 255, 0.4)',}}>
      <Typography variant="h5" gutterBottom sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#42442c',
                  fontWeight: 'bold',
                  textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
                }}>
          Search Results:
      </Typography>

      <Grid mt={4} >
        

        {hasSearched && results.length === 0 ? (
          <Typography sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#2c2d21',
                  fontWeight: 'bold',
                }}>No results found.</Typography>
        ) : (
          results.map((movie, index) => (
            <Box
              key={index}
              mb={3}
              p={2}
              border={1}
              borderRadius={4}
              sx={{backgroundColor: 'rgba(255, 255, 255, 0.7)'}}
              
            >
              <Typography variant="h6" sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#2c2d21',
                  fontWeight: 'bold',
                }}>Movie Title: {movie.title}
              </Typography>

              <Typography sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#2c2d21',
                  fontWeight: 'bold',
                }}>Movie Director(s): {movie.directors}
              </Typography>

              <Typography sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#2c2d21',
                  fontWeight: 'bold',
                }}>Average Rating: {movie.averageRating}
              </Typography>
              
              <Typography sx={{
                  fontFamily: 'Verdana, sans-serif',
                  color: '#2c2d21',
                  fontWeight: 'bold',
                }}>Reviews:
              </Typography>

              {movie.reviews &&
                movie.reviews.split('\n').map((review, index) => (
                    <Typography key={index}>
                      {review === 'No reviews' ? review : `"${review}"`}
                    </Typography>
              ))}
            </Box>
          ))
        )}
        </Grid>
      </Grid>
    </Box>
    </div>
  );
}

export default Search;
