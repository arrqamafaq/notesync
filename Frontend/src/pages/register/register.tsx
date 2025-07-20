import { useState } from "react";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/input-field";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5001/api";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.target as HTMLFormElement);
    const { email, password, password2 } = Object.fromEntries(formData.entries());

    if (password !== password2) {
      setError("Passwords do not match");
      return;
    }

    //  use async function to handle registration
    const registerUser = async () => {
      try {
        const response = await fetch(`${BASE_URL}/user/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Registration failed");
        }

        navigate("/login?success=1");
      } catch (error) {
        setError(error instanceof Error ? error.message : "An unexpected error occurred");
      }
    };

    registerUser();
  };

  return (
    <main className="flex flex-col items-center justify-center py-24 gap-12 bg-zinc-50 min-h-screen">
      <h1 className="text-3xl font-semibold text-center">Register</h1>
      <form onSubmit={(e) => handleFormSubmission(e)} className="w-full bg-white shadow-sm max-w-md p-8 rounded-xl">
        <div className="flex flex-col gap-8">
          <InputField required label="Email" id="email" name="email" type="email" placeholder="Enter your Email Address" />
          <InputField required label="Password" id="password" name="password" type="password" placeholder="Choose your password" />
          <InputField
            required
            label="Re Enter Password"
            id="password2"
            name="password2"
            type="password"
            placeholder="Confirm your password"
          />
        </div>
        {error && <p className="text-sm text-red-600 mt-4 text-center">{error}</p>}
        <Button type="submit" className="mt-8 w-full">
          Register
        </Button>
      </form>
    </main>
  );
};

export default Register;
