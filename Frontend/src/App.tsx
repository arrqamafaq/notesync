import ButtonLink from "./components/ui/ButtonLink";

const App = () => {
  return (
    <main className="w-full h-screen flex flex-col items-center justify-center bg-zinc-50">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to the <span className="text-blue-500">Note App</span>
      </h1>
      <p className="text-lg text-zinc-600">This is a minimal note-taking application built with MERN.</p>
      <div className="mt-12 flex items-center gap-3">
        <ButtonLink variant="primary" href="/login">
          Login
        </ButtonLink>
        <ButtonLink variant="secondary" href="/register">
          Signup
        </ButtonLink>
      </div>
    </main>
  );
};

export default App;
