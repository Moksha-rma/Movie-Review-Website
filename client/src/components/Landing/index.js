import * as React from 'react';
import MyAppbar from '../App/MyAppbar';
import mainbg from '../../assets/mainbg2.png';
import Box from '@mui/material/Box'; 
import Typography from '@mui/material/Typography'; 
import lotusImage from '../../assets/lotus.png';
import { useNavigate } from 'react-router-dom';
const Landing = () => {
  const navigate = useNavigate();

  return (
    <div>
      
      {/* the default background I used for all my pages */}
      
      <Box
        sx={{
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundImage: `url(${mainbg})`,
          backgroundSize: "100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          
        }}
      >
        <MyAppbar />

      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          mt: 4, // top margin to push it a bit down from the top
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
          {/* the title and description on my landing page */}
          <Typography
            variant="h2"
            align="center"
            sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}
          >
            ˖᯽ ݁˖Floral Films˖᯽ ݁˖
          </Typography>
          <Box sx={{
            mt: 3,
          }}>
          <Typography sx={{
              fontFamily: 'Verdana, sans-serif',
              color: '#42442c',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.7)',
            }}>
            Welcome to Floral Films! Search and review some movies in this botanical garden ❀˖ °
          </Typography>
          </Box>
        </Box>
      </Box>

      {/* start of lotus rows used to navigate to the other pages*/}
          <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={8}
          height="100vh"
          mt={-20}
        >
          {/* Lotus 1 */}
          <Box textAlign="center">
            <Box
              component="img"
              src={lotusImage}
              alt="Search Movies"
              sx={{ width: 120, height: 120, mb: 1, cursor: 'pointer', transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' }}}
              onClick={() => navigate('/Search')}
            />
            <Typography variant="subtitle1" fontWeight="bold">
              Search Movies
            </Typography>
          </Box>

          {/* Lotus 2 */}
          <Box textAlign="center">
            <Box
              component="img"
              src={lotusImage}
              alt="Write A Review"
              sx={{ width: 120, height: 120, mb: 1, cursor: 'pointer', transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' }}}
              onClick={() => navigate('/Review')}
            />
            <Typography variant="subtitle1" fontWeight="bold">
              Write A Review
            </Typography>
          </Box>

          {/* Lotus 3 */}
          <Box textAlign="center">
            <Box
              component="img"
              src={lotusImage}
              alt="My Page"
              sx={{ width: 120, height: 120, mb: 1, cursor: 'pointer', transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' }}}
              onClick={() => navigate('/MyPage')}
            />
            <Typography variant="subtitle1" fontWeight="bold">
              MyPage
            </Typography>
          </Box>

        </Box>
        </Box>
        

    </div>
  );
}

export default Landing;
