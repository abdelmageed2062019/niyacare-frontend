import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AuthForm from "./components/AuthForm";
import HomePage from "./components/HomePage";
import { useAuth } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import FindSpecialist from "./components/FindSpecialist/index";
import AdminDashboard from "./components/dashboard/AdminDashboard";

function App() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="admin-dashboard" element={<AdminDashboard />} />
        <Route
          path="/profile"
          element={user ? <Profile /> : <Navigate to="/login" />}
        />
        <Route
          path="/specials"
          element={user ? <FindSpecialist /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!user ? <AuthForm /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <AuthForm /> : <Navigate to="/" />}
        />
        <Route
          path="*"
          element={
            <div className="h-screen flex items-center justify-center">
              <p>Page not found</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
