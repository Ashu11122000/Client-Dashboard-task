/**
 * useDispatch: sends actions to Redux Store
 * useSelector: reads data from Redux store
 * fetchUsers: Redux async thunk that triggers API call
 * useUI: Custom hook from Context API for global UI state
 */

import { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/usersSlice";
import { useUI } from "../context/UIContext";
import { useDebounce } from "../hooks/useDbounce";
import { usePagination } from "../hooks/usePagination";

import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import UserTable from "../components/UserTable";
import UserDetails from "../components/UserDetails";
import {
  selectUsers,
  selectUserLoading,
  selectUsersError,
} from "../features/users/userSelector";

export default function Dashboard() {
  /**
   * dispatch is used to send actions to Redux store
   */
  const dispatch = useDispatch();

  /**
   * Read users slice from Redux store
   */
  const users = useSelector(selectUsers);
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUsersError);

  /**
   * UI Context
   */
  const { openUserModal } = useUI();

  /**
   * Local state
   */
  const [search, setSearch] = useState("");

  /**
   * Debounced search value
   */
  const debouncedSearch = useDebounce(search);

  /**
   * Fetch users on mount
   */
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  /**
   * Filter users (memoized)
   */
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [users, debouncedSearch]);

  /**
   * Pagination (AFTER filteredUsers exists)
   */
  const { paginatedData, currentPage, totalPages, nextPage, prevPage } =
    usePagination(filteredUsers, 5);

  /**
   * Stable click handler
   */
  const handleUserClick = useCallback(
    (user) => {
      openUserModal(user);
    },
    [openUserModal]
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Client Dashboard
      </h1>

      {/* Search */}
      {!loading && !error && users.length > 0 && (
        <input
          type="text"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 w-full max-w-sm rounded-md border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      )}

      {/* Pagination Controls */}
      {!loading && !error && filteredUsers.length > 0 && (
        <div className="mb-4 flex items-center gap-3">
          <button
            onClick={prevPage}
            className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
          >
            Next
          </button>
        </div>
      )}

      {/* UI States */}
      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && users.length === 0 && <EmptyState />}

      {!loading && !error && filteredUsers.length === 0 && (
        <p className="text-sm text-gray-500 mt-4">No users found.</p>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <UserTable users={paginatedData} onUserClick={handleUserClick} />
      )}

      {/* User Details Modal */}
      <UserDetails />
    </div>
  );
}
