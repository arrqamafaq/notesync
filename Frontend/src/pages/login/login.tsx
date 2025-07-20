import InputField from "../../components/ui/input-field";
import Button from "../../components/ui/Button";
import { useSearchParams } from "react-router-dom";

const Login = () => {
  const [searchParams] = useSearchParams();

  const success = searchParams.get("success");

  return (
    <main className="flex flex-col items-center justify-center py-24 gap-12 bg-zinc-50 min-h-screen relative">
      {success && (
        <div className="absolute w-full top-0 left-0 bg-green-100 text-center text-sm text-green-800 p-4 border-b border-green-500">
          Registration successful! You can now log in.
        </div>
      )}
      <h1 className="text-3xl font-semibold text-center">Login</h1>
      <form className="w-full bg-white shadow-sm max-w-md p-8 rounded-xl">
        <div className="flex flex-col gap-8">
          <InputField required label="Email" id="email" name="email" type="email" placeholder="Enter your Email Address" />
          <InputField required label="Password" id="password" name="password" type="password" placeholder="Enter your password" />
        </div>
        <Button type="submit" className="mt-8 w-full">
          Login
        </Button>
      </form>
    </main>
  );
};

export default Login;
