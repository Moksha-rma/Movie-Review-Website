import * as React from 'react';
import MyAppbar from '../App/MyAppbar';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import mainbg from '../../assets/mainbg2.png';

const MyPage = () => {
  const [userData, setUserData] = React.useState(null);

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


  return (
    <div>
      
      {/* TODO: my page */}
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
          
        <Grid container rowSpacing={5} direction= "column" alignItems = "left" sx={{maxWidth:'50%',margin: '2rem auto 0', p: 4, boxShadow: 3,backgroundColor: 'rgba(255, 255, 255, 0.4)'}} >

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
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Welcome, {userData.firstName} {userData.lastName}!
              </Typography>
              </Grid>

              <Grid item sx={{ mt: 3 }}>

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
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Email: {userData.email}
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                Phone: {userData.phone || 'Not provided'}
              </Typography>

              <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
                
                  Birthday: {userData.dateOfBirth.split('T')[0] || 'Not provided'}
                
              </Typography>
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