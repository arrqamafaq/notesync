import { Suspense } from "react";
import Header from "./_components/header";
import NotesList from "./_components/notes-list";

const Dashboard = () => {
  return (
    <main className="flex flex-col">
      <Header />
      <NotesList />
    </main>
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
