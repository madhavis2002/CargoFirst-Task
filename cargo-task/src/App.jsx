import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import JobPosted from './components/JobPosted';
import Profile from './components/Profile';
import CustomerAnalysis from './components/CustomerAnalysis';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }>
            <Route path="jobs" element={<JobPosted />} />
            <Route path="profile" element={<Profile />} />
            <Route path="analysis" element={<CustomerAnalysis />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;