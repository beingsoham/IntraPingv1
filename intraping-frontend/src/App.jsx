import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import TeacherLogin from './pages/TeacherLogin';
import StudentLogin from './pages/StudentLogin';
import StudentVerify from './pages/StudentVerify';
import About from './pages/About';
import Contact from './pages/Contact';

// Layout
// FeedLayout lives in `src/layout/FeedLayout.jsx` (not under components)
import FeedLayout from './layout/FeedLayout';

// Feed pages
import Home from './pages/feed/Home';
import Announcements from './pages/feed/Announcements';
import Profile from './pages/feed/Profile';
import Settings from './pages/feed/Settings';
import Search from './pages/feed/Search';

function App() {
  return (
    <Routes>
      {/* Auth routes */}
      <Route path="/" element={<Login />} />
      <Route path="/login/teacher" element={<TeacherLogin />} />
      <Route path="/login/student" element={<StudentLogin />} />
      <Route path="/login/student/verify" element={<StudentVerify />} />
<Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />

      {/* Feed layout with nested routes */}
      <Route path="/feed" element={<FeedLayout />}>
        {/* Default feed route */}
        <Route index element={<Navigate to="home" replace />} />

        <Route path="home" element={<Home />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="search" element={<Search />} />
      </Route>
    </Routes>
  );
}

export default App;
