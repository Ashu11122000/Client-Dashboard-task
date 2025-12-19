import { useEffect, useState } from "react";

import { getUsers } from "../components/Services/UserService";

import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import UserTable from "../components/UserTable";
import UserDetails from "../components/UserDetails";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Client Dashboard
      </h1>

      {!loading && !error && users.length > 0 && (
        <input
          type="text"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 w-full max-w-sm rounded-md border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      )}

      {loading && <Loader />}

      {error && <ErrorState message={error} />}

      {!loading && !error && users.length === 0 && <EmptyState />}

      {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
        <p className="text-sm text-gray-500 mt-4">No users found.</p>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <UserTable users={filteredUsers} onUserClick={handleUserClick} />
      )}

      {isModalOpen && (
        <UserDetails
          user={selectedUser}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
