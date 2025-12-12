export default function User({ employees, loading }) {
  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl mb-4">User View</h2>

      <table className="border-collapse border w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td className="border p-2">{e.id}</td>
              <td className="border p-2">{e.name}</td>
              <td className="border p-2">{e.lastname}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
