import React, { Suspense } from "react";

const Login = React.lazy(() => import("./login"));

const LoginPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Login />
    </Suspense>
  );
};

export default LoginPage;
