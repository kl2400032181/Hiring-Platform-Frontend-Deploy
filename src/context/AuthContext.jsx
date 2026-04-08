import { useEffect, useState } from "react";
import { AuthContext } from "./authState";

const USERS_STORAGE_KEY = "proconnect-users";
const SESSION_STORAGE_KEY = "proconnect-session";

const defaultAccounts = [
  {
    id: "demo-user",
    role: "user",
    name: "Demo User",
    email: "user@proconnect.com",
    password: "user123",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Demo%20User"
  },
  {
    id: "demo-admin",
    role: "admin",
    name: "Demo Admin",
    email: "admin@proconnect.com",
    password: "admin123",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Demo%20Admin"
  }
];

const readJson = (key, fallback) => {
  if (typeof window === "undefined") {
    return fallback;
  }

  const value = window.localStorage.getItem(key);

  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const AuthProvider = ({ children }) => {
  const [accounts, setAccounts] = useState(() => {
    const storedAccounts = readJson(USERS_STORAGE_KEY, []);
    return storedAccounts.length ? storedAccounts : defaultAccounts;
  });
  const [currentUser, setCurrentUser] = useState(() => readJson(SESSION_STORAGE_KEY, null));

  useEffect(() => {
    writeJson(USERS_STORAGE_KEY, accounts);
  }, [accounts]);

  useEffect(() => {
    if (currentUser) {
      writeJson(SESSION_STORAGE_KEY, currentUser);
    } else {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [currentUser]);

  const register = ({ role, name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingAccount = accounts.find((account) => account.email === normalizedEmail && account.role === role);

    if (existingAccount) {
      return { ok: false, message: "An account already exists for this role and email." };
    }

    const nextAccount = {
      id: crypto.randomUUID(),
      role,
      name: name.trim(),
      email: normalizedEmail,
      password,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim() || email.trim())}`
    };

    setAccounts((previous) => [...previous, nextAccount]);
    setCurrentUser({
      id: nextAccount.id,
      role: nextAccount.role,
      name: nextAccount.name,
      email: nextAccount.email,
      avatar: nextAccount.avatar
    });

    return { ok: true, message: "Account created successfully." };
  };

  const login = ({ role, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = accounts.find(
      (item) => item.email === normalizedEmail && item.role === role && item.password === password
    );

    if (!account) {
      return { ok: false, message: "No matching account found. Please create an account first." };
    }

    setCurrentUser({
      id: account.id,
      role: account.role,
      name: account.name,
      email: account.email,
      avatar: account.avatar
    });

    return { ok: true, message: "Login successful." };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = { currentUser, accounts, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
