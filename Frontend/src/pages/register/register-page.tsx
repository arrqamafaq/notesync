import React, { Suspense } from "react";

const Register = React.lazy(() => import("./register"));

const RegisterPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Register />
    </Suspense>
  );
};

export default RegisterPage;
