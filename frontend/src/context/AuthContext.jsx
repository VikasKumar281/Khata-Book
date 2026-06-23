import React, {
  createContext,
  useContext,
  useState,
} from "react";

import api from "../api";

const AuthContext = createContext();

export function AuthProvider({
  children,
}) {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [username, setUsername] =
    useState(
      localStorage.getItem("username")
    );

  const login = async (
    uname,
    password
  ) => {
    const res = await api.post(
      "/auth/login",
      {
        username: uname,
        password,
      }
    );

    localStorage.setItem(
      "token",
      res.data.token
    );

    localStorage.setItem(
      "username",
      res.data.user.username
    );

    localStorage.setItem(
      "firstName",
      res.data.user.firstName
    );

    localStorage.setItem(
      "lastName",
      res.data.user.lastName
    );

    setToken(res.data.token);

    setUsername(
      res.data.user.username
    );
  };

  const register = async (
    firstName,
    lastName,
    username,
    password
  ) => {
    await api.post(
      "/auth/register",
      {
        firstName,
        lastName,
        username,
        password,
      }
    );
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "username"
    );

    localStorage.removeItem(
      "firstName"
    );

    localStorage.removeItem(
      "lastName"
    );

    setToken(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        username,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}