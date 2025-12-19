export default function AdminUsers() {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  return (
    <div className="min-h-screen p-10 bg-purple-100">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-8">
        Registered Users
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.length === 0 && (
          <p className="text-center text-gray-600">No users found.</p>
        )}

        {users.map((u) => (
          <div
            key={u.email}
            className="bg-white shadow-lg p-5 rounded-xl border"
          >
            <h2 className="text-xl font-bold text-purple-700">{u.name}</h2>
            <p><strong>Email:</strong> {u.email}</p>
            <p><strong>Phone:</strong> {u.phone}</p>
            <p><strong>Place:</strong> {u.place}</p>
            <p><strong>Education:</strong> {u.education}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
