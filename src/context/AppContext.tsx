import { createContext, ReactNode, useMemo, useState } from "react";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

type AppState = {
  loading: boolean;
  data: User[];
  error: string | null;
};

type AppContextValue = {
  users: AppState;
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const defaultUsers: AppState = {
  loading: false,
  data: [],
  error: null,
};

export const AppContext = createContext<AppContextValue>({
  users: defaultUsers,
  theme: "light",
  toggleTheme: () => {},
});

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [users] = useState<AppState>({
    loading: false,
    data: [
      {
        id: 1,
        name: "Oleksandr Hordiiuk",
        email: "oleksandr@example.com",
        role: "UI/UX Designer",
      },
      {
        id: 2,
        name: "Dio Brando",
        email: "anna@example.com",
        role: "Frontend Developer",
      },
      {
        id: 3,
        name: "Yezhikshadow",
        email: "mark@example.com",
        role: "Project Manager",
      },
    ],
    error: null,
  });

  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  const value = useMemo(
    () => ({
      users,
      theme,
      toggleTheme,
    }),
    [users, theme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}