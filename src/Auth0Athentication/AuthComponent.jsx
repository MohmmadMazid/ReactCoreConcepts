import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const AuthComponent = () => {
  const { user, loginWithRedirect, isAuthenticated, logout } = useAuth0();
  console.log(user);
  return (
    <div>
      <h1>Hello Welcome To Auth-0 </h1>
      {isAuthenticated ? (
        <>
          <h1>Welcome back {user.name.slice(0, 6)}</h1>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <div>
          <button onClick={loginWithRedirect}>Login</button>
        </div>
      )}
    </div>
  );
};

export default AuthComponent;
