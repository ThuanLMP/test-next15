"use client";

import { useState, useTransition } from "react";
import {
  createUser,
  deleteUser,
  redirectToProfile,
} from "../actions/user-actions";

export default function ServerActionDemo() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      createdAt: "2024-01-15T10:00:00Z",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      createdAt: "2024-01-14T15:30:00Z",
    },
  ]);

  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleCreateUser = async (formData: FormData) => {
    startTransition(async () => {
      try {
        const newUser = await createUser(formData);
        setUsers((prev) => [...prev, newUser]);
        setMessage(`User ${newUser.name} created successfully!`);
      } catch (error: any) {
        setMessage(`Error: ${error.message}`);
      }
    });
  };

  const handleDeleteUser = async (userId: string) => {
    startTransition(async () => {
      try {
        const result = await deleteUser(userId);
        if (result.success) {
          setUsers((prev) =>
            prev.filter((user) => user.id !== parseInt(userId))
          );
          setMessage(`User ${userId} deleted successfully!`);
        }
      } catch (error: any) {
        setMessage(`Error: ${error.message}`);
      }
    });
  };

  const handleRedirect = async (userId: string) => {
    startTransition(async () => {
      try {
        const result = await redirectToProfile(userId);
        setMessage(`Would redirect to: ${result.redirect}`);
      } catch (error: any) {
        setMessage(`Error: ${error.message}`);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <h4 className="font-semibold text-blue-900 mb-2">
          Server Actions Demo
        </h4>
        <p className="text-sm text-blue-700">
          Server Actions allow you to run server-side code directly from client
          components. They handle form submissions, mutations, and server-side
          logic.
        </p>
      </div>

      {/* Create User Form */}
      <div className="bg-white border border-gray-200 rounded-md p-4">
        <h5 className="font-semibold text-gray-900 mb-3">
          Create User (Server Action)
        </h5>
        <form action={handleCreateUser} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Creating..." : "Create User"}
          </button>
        </form>
      </div>

      {/* Users List */}
      <div className="bg-white border border-gray-200 rounded-md p-4">
        <h5 className="font-semibold text-gray-900 mb-3">Users List</h5>
        <div className="space-y-2">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center p-3 bg-gray-50 rounded-md"
            >
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
                <p className="text-xs text-gray-500">
                  Created: {new Date(user.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDeleteUser(user.id.toString())}
                  disabled={isPending}
                  className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded hover:bg-red-200 disabled:opacity-50"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleRedirect(user.id.toString())}
                  disabled={isPending}
                  className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded hover:bg-green-200 disabled:opacity-50"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message Display */}
      {message && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
          <p className="text-sm text-yellow-800">{message}</p>
        </div>
      )}

      {/* Server Action Types */}
      <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <h5 className="font-semibold text-gray-900 mb-3">
          Server Action Types Demonstrated
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white p-3 rounded border">
            <h6 className="font-medium text-gray-900 mb-1">Form Actions</h6>
            <p className="text-gray-600">
              Handle form submissions with validation
            </p>
          </div>
          <div className="bg-white p-3 rounded border">
            <h6 className="font-medium text-gray-900 mb-1">Mutation Actions</h6>
            <p className="text-gray-600">Create, update, delete operations</p>
          </div>
          <div className="bg-white p-3 rounded border">
            <h6 className="font-medium text-gray-900 mb-1">
              Navigation Actions
            </h6>
            <p className="text-gray-600">
              Server-side redirects and navigation
            </p>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Server Actions Note:</strong> These functions run on the server
        and can access databases, file systems, and other server resources.
        They&apos;re automatically optimized and can be used in forms or called
        directly from client components.
      </div>
    </div>
  );
}
