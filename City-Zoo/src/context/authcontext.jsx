import { useCallback, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authservice";
import { AuthContext } from "./useauth";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    authService.getSession().then((current) => {
      if (!active) return;
      setUser(current);
      setStatus(current ? "authenticated" : "anonymous");
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const current = await authService.login(credentials);
    setUser(current);
    setStatus("authenticated");
    return current;
  }, []);

  const register = useCallback(async (details) => {
    const current = await authService.register(details);
    setUser(current);
    setStatus("authenticated");
    return current;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    setStatus("anonymous");
  }, []);

  const userId = user?.id;

  const updateProfile = useCallback(
    async (details) => {
      const updated = await authService.updateProfile(userId, details);
      setUser(updated);
      return updated;
    },
    [userId]
  );

  const changePassword = useCallback(
    (details) => authService.changePassword(userId, details),
    [userId]
  );

  const value = useMemo(
    () => ({
      user,
      status,
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
      updateProfile,
      changePassword,
    }),
    [user, status, login, register, logout, updateProfile, changePassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;