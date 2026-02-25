// // components/UsersTable.tsx

//hdha shihe 
// interface User {
//   name: string;
//   email: string;
// }

// interface Props {
//   users: User[];
// }

// export default function UsersTable({ users }: Props) {
//   return (
//     <table style={{ marginTop: "30px", width: "100%", borderCollapse: "collapse" }}>
//       <thead>
//         <tr>
//           <th style={{ border: "1px solid #000", padding: "8px" }}>Nom</th>
//           <th style={{ border: "1px solid #000", padding: "8px" }}>Email</th>
//         </tr>
//       </thead>
//       <tbody>
//         {users.map((user, index) => (
//           <tr key={index}>
//             <td style={{ border: "1px solid #000", padding: "8px" }}>{user.name}</td>
//             <td style={{ border: "1px solid #000", padding: "8px" }}>{user.email}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }
"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  refresh: number;
}

export default function UsersTable({ refresh }: Props) {
 
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, [refresh]);

  // DELETE
  const handleDelete = async (id: number) => {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchUsers();
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!editingUser) return;

    await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingUser),
    });

    setEditingUser(null);
    fetchUsers();
  };

  return (
    <>
      <table style={{ marginTop: "30px", width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => setEditingUser(user)}>Modifier</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* POPUP EDIT */}
      {editingUser && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3>Modifier utilisateur</h3>

            <input
              value={editingUser.name}
              onChange={(e) =>
                setEditingUser({ ...editingUser, name: e.target.value })
              }
            />

            <input
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
            />

            <div style={{ marginTop: "10px" }}>
              <button onClick={() => setEditingUser(null)}>Annuler</button>
              <button onClick={handleUpdate}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle: React.CSSProperties = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
};