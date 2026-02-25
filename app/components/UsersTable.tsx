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

//2 fetching 
// "use client";

// import { useEffect, useState } from "react";

// interface User {
//   id: number;
//   name: string;
//   email: string;
// }

// interface Props {
//   refresh: number;
// }

// export default function UsersTable({ refresh }: Props) {
//   const [users, setUsers] = useState<User[]>([]);
//   const [editingUser, setEditingUser] = useState<User | null>(null);

//   const fetchUsers = async () => {
//     const res = await fetch("/api/users");
//     const data = await res.json();
//     setUsers(data);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [refresh]);

//   // DELETE
//   const handleDelete = async (id: number) => {
//     await fetch("/api/users", {
//       method: "DELETE",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ id }),
//     });
//     fetchUsers();
//   };

//   // UPDATE
//   const handleUpdate = async () => {
//     if (!editingUser) return;

//     await fetch("/api/users", {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(editingUser),
//     });

//     setEditingUser(null);
//     fetchUsers();
//   };

//   return (
//     <>
//       <table style={tableStyle}>
//         <thead style={{ backgroundColor: "#f1f3f6" }}>
//           <tr>
//             <th style={thtdStyle}>Nom</th>
//             <th style={thtdStyle}>Email</th>
//             <th style={thtdStyle}>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id} style={{ transition: "0.2s" }}>
//               <td style={thtdStyle}>{user.name}</td>
//               <td style={thtdStyle}>{user.email}</td>
//               <td style={thtdStyle}>
//                 <button
//                   style={{
//                     ...actionButtonStyle,
//                     backgroundColor: "#2196F3",
//                     color: "white",
//                   }}
//                   onClick={() => setEditingUser(user)}
//                 >
//                   Modifier
//                 </button>

//                 <button
//                   style={{
//                     ...actionButtonStyle,
//                     backgroundColor: "#f44336",
//                     color: "white",
//                   }}
//                   onClick={() => handleDelete(user.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* POPUP EDIT */}
//       {editingUser && (
//         <div style={overlayStyle}>
//           <div style={modalStyle}>
//             <h3 style={{ marginBottom: "15px" }}>Modifier utilisateur</h3>

//             <input
//               style={inputStyle}
//               value={editingUser.name}
//               onChange={(e) =>
//                 setEditingUser({ ...editingUser, name: e.target.value })
//               }
//             />

//             <input
//               style={inputStyle}
//               value={editingUser.email}
//               onChange={(e) =>
//                 setEditingUser({ ...editingUser, email: e.target.value })
//               }
//             />

//             <div style={{ marginTop: "15px", textAlign: "right" }}>
//               <button
//                 style={{
//                   ...actionButtonStyle,
//                   backgroundColor: "#9e9e9e",
//                   color: "white",
//                 }}
//                 onClick={() => setEditingUser(null)}
//               >
//                 Annuler
//               </button>

//               <button
//                 style={{
//                   ...actionButtonStyle,
//                   backgroundColor: "#4CAF50",
//                   color: "white",
//                 }}
//                 onClick={handleUpdate}
//               >
//                 Enregistrer
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// /* ================= STYLES ================= */

// const overlayStyle: React.CSSProperties = {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   width: "100vw",
//   height: "100vh",
//   backgroundColor: "rgba(0,0,0,0.5)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 1000,
// };

// const modalStyle: React.CSSProperties = {
//   backgroundColor: "#fff",
//   padding: "25px",
//   borderRadius: "10px",
//   width: "350px",
//   boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
// };

// const tableStyle: React.CSSProperties = {
//   marginTop: "30px",
//   width: "100%",
//   borderCollapse: "collapse",
//   backgroundColor: "#fff",
//   borderRadius: "10px",
//   overflow: "hidden",
//   boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
// };

// const thtdStyle: React.CSSProperties = {
//   padding: "12px",
//   borderBottom: "1px solid #eee",
//   textAlign: "left",
// };

// const actionButtonStyle: React.CSSProperties = {
//   padding: "6px 12px",
//   marginRight: "5px",
//   border: "none",
//   borderRadius: "6px",
//   cursor: "pointer",
//   fontWeight: "bold",
// };

// const inputStyle: React.CSSProperties = {
//   width: "100%",
//   padding: "8px",
//   marginBottom: "10px",
//   borderRadius: "5px",
//   border: "1px solid #ccc",
// };
"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UsersTable() {
  const queryClient = useQueryClient();
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // GET USERS 
  const { data: users = [], isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users");
      return res.json();
    },
  });

  // DELETE USER 
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  //  UPDATE USER 
  const updateMutation = useMutation({
    mutationFn: async (user: User) => {
      await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
    },
    onSuccess: () => {
      setEditingUser(null);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <table style={tableStyle}>
        <thead style={{ backgroundColor: "#f1f3f6" }}>
          <tr>
            <th style={thtdStyle}>Nom</th>
            <th style={thtdStyle}>Email</th>
            <th style={thtdStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ transition: "0.2s" }}>
              <td style={thtdStyle}>{user.name}</td>
              <td style={thtdStyle}>{user.email}</td>
              <td style={thtdStyle}>
                <button
                  style={{ ...actionButtonStyle, backgroundColor: "#2196F3", color: "white" }}
                  onClick={() => setEditingUser(user)}
                >
                  Modifier
                </button>
                <button
                  style={{ ...actionButtonStyle, backgroundColor: "#f44336", color: "white" }}
                  onClick={() => deleteMutation.mutate(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* // POPUP EDIT   */}
      
      {editingUser && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3 style={{ marginBottom: "15px" }}>Modifier utilisateur</h3>

            <input
              style={inputStyle}
              value={editingUser.name}
              onChange={(e) =>
                setEditingUser({ ...editingUser, name: e.target.value })
              }
            />

            <input
              style={inputStyle}
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
            />

            <div style={{ marginTop: "15px", textAlign: "right" }}>
              <button
                style={{ ...actionButtonStyle, backgroundColor: "#9e9e9e", color: "white" }}
                onClick={() => setEditingUser(null)}
              >
                Annuler
              </button>

              <button
                style={{ ...actionButtonStyle, backgroundColor: "#4CAF50", color: "white" }}
                onClick={() => editingUser && updateMutation.mutate(editingUser)}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// STYLES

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
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "350px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
};

const tableStyle: React.CSSProperties = {
  marginTop: "30px",
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const thtdStyle: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  textAlign: "left",
};

const actionButtonStyle: React.CSSProperties = {
  padding: "6px 12px",
  marginRight: "5px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};