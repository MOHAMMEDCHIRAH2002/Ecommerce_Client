export default function Users() {
  const admins = [
    { id: 1, name: "Admin User", email: "admin@demo.com", role: "admin" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Users Management</h2>

      <div className="overflow-auto rounded-2xl border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">Name</th>
              <th className="p-4 text-left font-semibold text-gray-700">Email</th>
              <th className="p-4 text-center font-semibold text-gray-700">Role</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-gray-600">{user.email}</td>
                <td className="p-4 text-center">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 rounded-2xl p-6 text-center">
        <p className="text-blue-700">
          💡 User management functionality can be extended here (Add/Edit/Delete admins)
        </p>
      </div>
    </div>
  );
}
