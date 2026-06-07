import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Overview } from './pages/dashboard/Overview';
import { Profile } from './pages/dashboard/Profile';
import { Analytics } from './pages/dashboard/Analytics';
import { Training } from './pages/dashboard/Training';
import { Gear } from './pages/dashboard/Gear';
import { Badges } from './pages/dashboard/Badges';
import { Events } from './pages/dashboard/Events';
import { Feeds } from './pages/dashboard/Feeds';
import { BMI } from './pages/dashboard/BMI';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="profile" element={<Profile />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="bmi" element={<BMI />} />
          <Route path="training" element={<Training />} />
          <Route path="gear" element={<Gear />} />
          <Route path="badges" element={<Badges />} />
          <Route path="campaigns" element={<Events />} />
          <Route path="feeds" element={<Feeds />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
