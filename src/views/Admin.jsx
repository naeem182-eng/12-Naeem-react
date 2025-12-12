import { useState } from "react";

export default function Admin({
  employees,
  loading,
  addEmployee,
  deleteEmployee,
}) {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fname || !lname) return;

    // ส่งฟิลด์ที่ API ใช้จริง
    addEmployee({
      name: fname,
      lastname: lname,
    });

    setFname("");
    setLname("");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl mb-4">Admin View</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={fname}
          placeholder="First name"
          onChange={(e) => setFname(e.target.value)}
          className="border p-1"
        />
        <input
          type="text"
          value={lname}
          placeholder="Last name"
          onChange={(e) => setLname(e.target.value)}
          className="border p-1"
        />
        <button className="bg-green-300 px-3">Add</button>
      </form>

      <table className="border-collapse border w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td className="border p-2">{e.id}</td>
              <td className="border p-2">{e.name}</td>
              <td className="border p-2">{e.lastname}</td>
              <td className="border p-2">
                <button
                  onClick={() => deleteEmployee(e.id)}
                  className="bg-red-300 px-2"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
