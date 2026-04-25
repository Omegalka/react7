import { memo, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { UserList } from "./UserList";

export const UserSection = memo(function UserSection() {
  const { theme, toggleTheme } = useContext(AppContext);

  return (
    <section className={`user-section ${theme}`}>
      <div className="header">
        <div>
          <h1>React Context App</h1>
          <p>Data is shared through context without props.</p>
        </div>

        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "dark" : "light"} theme
        </button>
      </div>

      <UserList />
    </section>
  );
});