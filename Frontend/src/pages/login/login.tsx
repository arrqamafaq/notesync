import { useState, useContext } from "react";
import InputField from "../../components/ui/input-field";
import Button from "../../components/ui/Button";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth/auth-context";

const BASE_URL = "http://localhost:5001/api";

const Login = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);
  const [error, setError] = useState("");

  const success = searchParams.get("success");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!authContext) {
      setError("Auth context is not available.");
      return;
    }

    const formData = new FormData(e.target as HTMLFormElement);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`${BASE_URL}/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed. Please check your credentials.");
      }

      authContext.login(data);
      console.log(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center py-24 gap-12 bg-zinc-50 min-h-screen relative">
      {success && (
        <div className="absolute w-full top-0 left-0 bg-green-100 text-center text-sm text-green-800 p-4 border-b border-green-500">
          Registration successful! You can now log in.
        </div>
      )}
      <h1 className="text-3xl font-semibold text-center">Login</h1>
      <form onSubmit={handleLogin} className="w-full bg-white shadow-sm max-w-md p-8 rounded-xl">
        <div className="flex flex-col gap-8">
          <InputField required label="Email" id="email" name="email" type="email" placeholder="Enter your Email Address" />
          <InputField required label="Password" id="password" name="password" type="password" placeholder="Enter your password" />
        </div>
        {error && <p className="text-sm text-red-600 mt-4 text-center">{error}</p>}
        <Button type="submit" className="mt-8 w-full">
          Login
        </Button>
      </form>
    </main>
  );
};

export default Login;
