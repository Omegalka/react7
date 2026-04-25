import { memo, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { UserProfile } from "./UserProfile";

export const UserList = memo(function UserList() {
  const { users } = useContext(AppContext);

  if (users.loading) {
    return <p>Loading users...</p>;
  }

  if (users.error) {
    return <p className="error">{users.error}</p>;
  }

  return (
    <div className="user-list">
      {users.data.map((user) => (
        <UserProfile key={user.id} user={user} />
      ))}
    </div>
  );
});