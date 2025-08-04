import * as React from 'react';
import MyAppbar from '../App/MyAppbar';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import mainbg from '../../assets/mainbg2.png';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';

const MyPage = () => {
  const [userData, setUserData] = React.useState(null);
  const [userFavourites, setUserFavourites] = React.useState(null);

  //loading in user data 
    React.useEffect(() => {
      loadUsers();
    }, []);

  const loadUsers = async () => {
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const users = await response.json();
      setUserData(users[0]);
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  //loading in user favourites table
  React.useEffect(() => {
    loadUserFavourites();
  }, []);

  const loadUserFavourites = async () => {
    try {
      const response = await fetch(`/api/user-favourites/${userID}`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      

      const favourites = await response.json();
      setUserFavourites(favourites);
    } catch (err) {
      console.error('Failed to load user favourites:', err);
    }
  };

  const [movies, setMovies] = React.useState([]);
  const [directors, setDirectors] = React.useState([]);

  const [selectedMovie, setSelectedMovie] = React.useState('');
  const [selectedDirector, setSelectedDirector] = React.useState('');
  const [userID, setUserID] = React.useState(1);
  const [submittedFavourites, setSubmittedFavourites] = React.useState(false);
  const [updatedFavourites, setUpdatedFavourites] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');

  // using the movies api from search
  React.useEffect(() => {loadMovies();}, []);
  
    const loadMovies = async () => {
      try {
        const response = await fetch('/api/movies');
  
        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }
  
        const data = await response.json();
        setMovies(data);
      } catch (error) {
        console.error('Failed to load Movies:', error);
      } finally {}
    };


    //loading in directors like how I loaded in movies
  React.useEffect(() => {loadDirectors();}, []);

    const loadDirectors = async () => {
      try {
        const response = await fetch('/api/directors');
  
        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }
  
        const data = await response.json();
        setDirectors(data);
      } catch (error) {
        console.error('Failed to load Directors:', error);
      } finally {}
    };

    //sending the user inputted favourites to the favourites table
    const handleChange = async () => {
      try {
        const response = await fetch('/api/user_favourites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userID: userID,
            movieID: selectedMovie,
            directorID: selectedDirector,
          }),
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || 'Failed to save favourites');
        }

        setErrorMessage('');
        setSubmittedFavourites(true);
      } catch (error) {
        console.error('Error saving favourites:', error.message);
        if (error.message === 'You have already selected your favourites.') {
          setErrorMessage('You have a pre-existing favourites entry, update to change.');
        }
      }
    };

    const handleUpdate = async () => {
      try {
        const response = await fetch(`/api/user_favourites/${userID}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            movieID: selectedMovie,
            directorID: selectedDirector,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to update favourites');
        }

        loadUserFavourites();
        setUpdatedFavourites(true);
        setErrorMessage('');
        
      } catch (error) {
        console.error('Error updating favourites:', error.message);
        setErrorMessage(error.message);
        
      }
    };

  return (
    <div>
      
      {/* background settings */}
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
          
        <Grid container rowSpacing={5} direction= "column" alignItems = "left" sx={{maxWidth:'60%',margin: '1rem auto 0', p: 4, boxShadow: 3,backgroundColor: 'rgba(255, 255, 255, 0.4)'}} >

          <Grid item>
          <Typography
            variant="h4"
            
            sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}
          >
            ˖᯽ ݁˖My Profile˖᯽ ݁˖
          </Typography>
          </Grid>

          <Grid item >
          {userData && (
            <>
              <Grid item>
              <Typography variant="h5" sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#b45370',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Welcome, {userData.firstName} {userData.lastName}!
              </Typography>
              </Grid>

              <Grid item sx={{ mt: 3 }}>
               <Box sx={{ display: 'flex', gap: 6, mt: 3 }}>
                  {/* Personal Info */}
                
               <Box>
              <Typography variant="h6" sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
              }}>
                Personal Info:
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#443420',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Email: {userData.email}
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#443420',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Phone: {userData.phone || 'Not provided'}
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#443420',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                
                  Birthday: {userData.dateOfBirth.split('T')[0] || 'Not provided'}
                
              </Typography>
              </Box> 

              <Box>
              <Typography variant="h6" sx={{fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',}}>
              
                Favourites:
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#443420',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Favourite Movie: {userFavourites?.movieTitle || 'Not selected'}
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#443420',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Favourite Director: {userFavourites?.director || 'Not selected'}
              </Typography>
              </Box>
              </Box>
            </Grid>

          {/* drop down menu for favourite directors and movies */}
              <Grid item>
                <FormControl fullWidth sx={{ mt: 2, backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px' }}>
                  <InputLabel sx={{color: 'black'}}>Favourite Movie</InputLabel>
                  <Select label= "Favourite Movie" value={selectedMovie} onChange={(e) => setSelectedMovie(e.target.value)}>
                    {movies.map((m) => (
                      <MenuItem key={m.id} value={m.id}>{m.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth sx={{ mt: 2 , backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '8px'}}>
                  <InputLabel sx={{color: 'black'}}>Favourite Director</InputLabel>
                  <Select label= "Favourite Director" value={selectedDirector} onChange={(e) => setSelectedDirector(e.target.value)}>
                    {directors.map((d) => (
                      <MenuItem key={d.directorID} value={d.directorID}>
                        {d.firstName} {d.lastName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>


              <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                <Button
                  variant="contained"
                  sx={{ mt: 3, backgroundColor: '#b45370', color: '#fff', '&:hover': {backgroundColor: '#ac4665ff',}
                }}
                  onClick={handleChange}
                >
                  Save
                </Button>

                <Button
                  variant="contained"
                  sx={{ mt: 3, backgroundColor: '#b45370', color: '#fff', '&:hover': {backgroundColor: '#ac4665ff',}}}
                  onClick={handleUpdate}
                >
                  Update
                </Button>
              </Box>

              {/* error and confirmation messages */}
              {submittedFavourites && (
                      <Grid item sx={{width:'fit-content', p: 2, boxShadow: 3, mt: 1, ml: '25%', backgroundColor: 'rgba(214, 133, 174, 0.5)'}}>
                        <Typography id="confirmation-message" sx={{ mt: 2 }}>
                          Your favourites have been saved!<br />
                        </Typography>
                      </Grid>
              )}

              {errorMessage && (
                      <Grid item sx={{ width: 'fit-content', p: 2, boxShadow: 3, mt: 1, ml: '25%', backgroundColor: 'rgba(255, 100, 100, 0.5)' }}>
                        <Typography id="error-message" sx={{ mt: 2 }}>
                          {errorMessage}
                        </Typography>
                      </Grid>
              )}
          
              {updatedFavourites && (
                      <Grid item sx={{ width: 'fit-content', p: 2, boxShadow: 3, mt: 1, ml: '25%', backgroundColor: 'rgba(214, 133, 174, 0.5)' }}>
                        <Typography id="error-message" sx={{ mt: 2 }}>
                          Your favourites have been updated!
                        </Typography>
                      </Grid>
              )}

          </Grid>
          </>
        )}
        </Grid>
      </Grid>
      </Box>
    </div>
  );
}

export default MyPage;