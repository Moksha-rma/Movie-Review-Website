import * as React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Landing from '../Landing';
import Review from '../Review';
import Search from '../Search';
import MyPage from '../MyPage';

const App = () => {
  return (
    <Router>
        <div>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/Review" element={<Review />} />
            <Route path="/Search" element={<Search />} />
            <Route path="/MyPage" element={<MyPage />} />
          </Routes>
        </div>
    </Router>

  );


}

export default App;
