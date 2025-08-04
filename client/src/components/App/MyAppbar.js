import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';

const MyAppbar = () => {
    const navigate = useNavigate();

    return(
        <AppBar position="static" sx={{ backgroundColor: '#b45370'}}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 0, fontWeight: 'bold',}} >
                °❀⋆.ೃ࿔*:･°❀⋆.ೃ࿔*:･ Floral Films 🌸
                </Typography>
                
                <Box sx={{ flexGrow: 1 }} />

                <Button color="inherit" id="nav-landing" onClick={() => navigate('/')}>
                Landing
                </Button>
                <Button color="inherit" id="nav-search" onClick={() => navigate('/Search')}>
                Search
                </Button>
                <Button color="inherit" id="nav-review" onClick={() => navigate('/Review')}>
                Review
                </Button>
                <Button color="inherit" id="nav-myPage" onClick={() => navigate('/MyPage')}>
                MyPage
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default MyAppbar