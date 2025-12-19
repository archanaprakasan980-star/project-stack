import { useEffect, useState } from "react";

export default function ViewUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Get users stored in localStorage (or later from backend)
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  return (
    <div className="min-h-screen bg-purple-100 p-8">
      <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-10">
        Registered Users
      </h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          No users found
        </p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-purple-700 text-white">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, index) => (
                <tr key={index} className="border-b">
                  <td className="p-4">{u.name}</td>
                  <td className="p-4">{u.email}</td>
                  <td className="p-4 capitalize">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
