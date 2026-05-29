import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  

 
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/admin/users",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUsers(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ================= BLOCK / UNBLOCK =================
  const toggleBlock = async (id) => {
    try {
      await axios.put(
        "http://localhost:5000/admin/block-user",
        { userId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // update UI instantly
      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, isBlocked: !u.isBlocked } : u
        )
      );
    } catch (err) {
      console.log(err);
      alert("Action failed");
    }
  };

  // ================= FILTER LOGIC =================
  const filtered = users
    .filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) =>
      roleFilter === "all" ? true : u.role === roleFilter
    )
    .filter((u) =>
      statusFilter === "all"
        ? true
        : statusFilter === "blocked"
        ? u.isBlocked
        : !u.isBlocked
    );

  // // ================= PAGINATION =================
  // const totalPages = Math.ceil(filtered.length / USERS_PER_PAGE);

  // const paginatedUsers = filtered.slice(
  //   (page - 1) * USERS_PER_PAGE,
  //   page * USERS_PER_PAGE
  // );

  const USERS_PER_PAGE = 10;

const totalPages = Math.ceil(filtered.length / USERS_PER_PAGE);

const indexOfFirst = (page - 1) * USERS_PER_PAGE;
const indexOfLast = page * USERS_PER_PAGE;

const paginatedUsers = filtered.slice(indexOfFirst, indexOfLast);

  // ================= UI =================
  return (
    <AdminLayout>
      <h2>Users Management 👤</h2>

  
      <div style={{ marginBottom: 15, display: "flex", gap: 10 }}>
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All Roles</option>
          <option value="client">Client</option>
          <option value="freelancer">Freelancer</option>
          <option value="admin">Admin</option>
        </select>

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

    
      {loading && <p>Loading users...</p>}

 
      {!loading && (
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone No</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.map((u,index) => (
              <tr key={u._id}>
                <td>
                  {indexOfFirst + index + 1}
                </td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>{u.role}</td>

                <td>
                  {u.isBlocked ? (
                    <span style={{ color: "red" }}>Blocked</span>
                  ) : (
                    <span style={{ color: "green" }}>Active</span>
                  )}
                </td>

                <td>
                  <button onClick={() => toggleBlock(u._id)}>
                    {u.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

     
      <div style={{ marginTop: 15 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} / {totalPages || 1}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </AdminLayout>
  );
}