import { Suspense, useContext } from "react";
import Button from "../../components/ui/Button";
import { AuthContext } from "../../context/auth/auth-context";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext) {
    return null;
  }

  const { auth, logout } = authContext;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50">
      <h1 className="text-3xl font-bold">Welcome, {auth?.email}</h1>
      <p className="text-lg text-zinc-600 mt-2">You are logged in.</p>
      <Button onClick={handleLogout} className="mt-8">
        Logout
      </Button>
    </div>
  );
};

const DashboardPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
};

export default DashboardPage;
