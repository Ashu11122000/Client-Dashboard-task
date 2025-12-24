import { useUI } from "../context/UIContext";

export default function UserDetails() {
  /**
   * Read modal state and selected user from Context
   */
  const { selectedUser, isModalOpen, closeUserModal } = useUI();

  /**
   * Guard clause:
   * Do not render modal if it's closed or user is not selected
   */
  if (!isModalOpen || !selectedUser) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">User Details</h2>

          <button
            onClick={closeUserModal}
            aria-label="Close modal"
            className="text-gray-400 transition hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3 text-sm text-gray-700">
          <p>
            <span className="font-medium">Name:</span> {selectedUser.name}
          </p>

          <p>
            <span className="font-medium">Email:</span> {selectedUser.email}
          </p>

          <p>
            <span className="font-medium">Phone:</span> {selectedUser.phone}
          </p>

          <p>
            <span className="font-medium">Website:</span>{" "}
            <a
              href={`https://${selectedUser.website}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              {selectedUser.website}
            </a>
          </p>

          <p>
            <span className="font-medium">Company:</span>{" "}
            {selectedUser.company?.name || "N/A"}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 text-right">
          <button
            onClick={closeUserModal}
            className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
