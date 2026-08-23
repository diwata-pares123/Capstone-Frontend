import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(() =>
    localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken') || null
  );
  const [roleId, setRoleId] = useState(() =>
    localStorage.getItem('roleId') || sessionStorage.getItem('roleId') || null
  );
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [rememberMe, setRememberMe] = useState(false);

  const setSession = (token, role, userData, remember = false) => {
    const storage = remember ? localStorage : sessionStorage;
    const other = remember ? sessionStorage : localStorage;

    storage.setItem('accessToken', token);
    storage.setItem('roleId', String(role));
    storage.setItem('user', JSON.stringify(userData));

    other.removeItem('accessToken');
    other.removeItem('roleId');
    other.removeItem('user');

    setAccessToken(token);
    setRoleId(role);
    setUser(userData);
    setRememberMe(remember);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('roleId');
    localStorage.removeItem('user');
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('roleId');
    sessionStorage.removeItem('user');
    setAccessToken(null);
    setRoleId(null);
    setUser(null);
  };

  useEffect(() => {
    if (!accessToken) return;
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('accessToken', accessToken);
    if (roleId) storage.setItem('roleId', String(roleId));
    if (user) storage.setItem('user', JSON.stringify(user));
  }, [accessToken, roleId, user, rememberMe]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        roleId: roleId ? Number(roleId) : null,
        user,
        isAuthenticated: !!accessToken,
        setSession,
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

export default AuthContext;
