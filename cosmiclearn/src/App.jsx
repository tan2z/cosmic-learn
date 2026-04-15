import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import './index.css';

import Home       from './pages/Home';
import Course     from './pages/Course';
import Login      from './pages/Login';
import Dashboard  from './pages/Dashboard';
import Learning   from './pages/Learning';
import WebSearch  from './pages/WebSearch';
import Indexing   from './pages/Indexing';
import Algorithms from './pages/Algorithms';
import Assessment from './pages/Assessment';
import Feedback   from './pages/Feedback';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"                     element={<Home />} />
          <Route path="/course"               element={<Course />} />
          <Route path="/login"                element={<Login />} />
          <Route path="/dashboard"            element={<Dashboard />} />
          <Route path="/learning"             element={<Learning />} />
          <Route path="/learning/websearch"   element={<WebSearch />} />
          <Route path="/learning/indexing"    element={<Indexing />} />
          <Route path="/learning/algorithms"  element={<Algorithms />} />
          <Route path="/assessment"           element={<Assessment />} />
          <Route path="/feedback"             element={<Feedback />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
