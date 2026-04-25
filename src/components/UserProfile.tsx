import { memo } from "react";
import type { User } from "../context/AppContext";

type UserProfileProps = {
  user: User;
};

export const UserProfile = memo(function UserProfile({
  user,
}: UserProfileProps) {
  return (
    <article className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <span>{user.role}</span>
    </article>
  );
});