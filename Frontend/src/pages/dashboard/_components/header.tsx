import { useContext } from "react";
import { AuthContext } from "../../../context/auth/auth-context";
import Button from "../../../components/ui/Button";

const Header = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    return null;
  }

  const auth = authContext.getCurrentUser();
  const user = auth?.email;

  const handleLogout = () => {
    authContext.logout();
  };

  return (
    <header className="w-full p-5 border-b border-zinc-300 flex justify-between items-center">
      <h2 className="text-base font-semibold">{user}</h2>
      <Button onClick={handleLogout} variant="secondary">
        Logout
      </Button>
    </header>
  );
};

export default Header;
