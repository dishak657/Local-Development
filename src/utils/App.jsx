import useUsers from "./hooks/useUsers";
import {Toaster} from "react-hot-toast";

export default function App() {
  const { users, isLoading, error } = useUsers();

  return (
    <div style={{ padding: "40" }}>
    
      <h1>Users List</h1>

      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}