// // // "use client";

// // // import { useState, useEffect } from "react";
// // // import SignupForm from "./components/SignupForm";

// // // interface User {
// // //   name: string;
// // //   email: string;
// // // }

// // // export default function HomePage() {
// // //   const [showForm, setShowForm] = useState(false);
// // //   const [users, setUsers] = useState<User[]>([]);

// // //   // Récupérer users du localStorage au chargement
// // //   //refresh
  
// // //   useEffect(() => {
// // //     const stored = localStorage.getItem("users");
// // //     if (stored) setUsers(JSON.parse(stored));
// // //   }, []);

// // //   const handleAddUser = (user: User) => {
// // //     const newUsers = [...users, user];
// // //     setUsers(newUsers);
// // //     localStorage.setItem("users", JSON.stringify(newUsers)); // sauvegarde
// // //     setShowForm(false);
// // //   };

// // //   return (
// // //     <div style={{ padding: "40px" }}>
// // //       <h1>Gestion des comptes</h1>
// // //       <button onClick={() => setShowForm(true)}>Ajouter</button>

// // //       {showForm && (
// // //         <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "20px" }}>
// // //           <SignupForm onCancel={() => setShowForm(false)} onSave={handleAddUser} />
// // //         </div>
// // //       )}

// // //       <h2>Liste des utilisateurs</h2>
// // //       <table style={{ marginTop: "30px", width: "100%", borderCollapse: "collapse" }}>
// // //         <thead>
// // //           <tr>
// // //             <th style={{ border: "1px solid #000", padding: "8px" }}>Nom</th>
// // //             <th style={{ border: "1px solid #000", padding: "8px" }}>Email</th>
// // //           </tr>
// // //         </thead>
// // //         <tbody>
// // //           {users.map((user, index) => (
// // //             <tr key={index}>
// // //               <td style={{ border: "1px solid #000", padding: "8px" }}>{user.name}</td>
// // //               <td style={{ border: "1px solid #000", padding: "8px" }}>{user.email}</td>
// // //             </tr>
// // //           ))}
// // //         </tbody>
// // //       </table>
// // //     </div>
// // //   );
// // // }
// // "use client";

// // import { useState, useEffect } from "react";
// // import SignupForm from "./components/SignupForm";
// // import UsersTable from "./components/UsersTable";

// // interface User {
// //   name: string;
// //   email: string;
// // }

// // export default function HomePage() {
// //   const [showForm, setShowForm] = useState(false);
// //   const [users, setUsers] = useState<User[]>([]);

// //   // Récupérer les users depuis la base via API
// //   const fetchUsers = async () => {
// //     try {
// //       const res = await fetch("/api/users"); // route GET
// //       const data = await res.json();
// //       setUsers(data);
// //     } catch (error) {
// //       console.error("Erreur fetch users:", error);
// //     }
// //   };


// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   // Ajouter un utilisateur via API POST
// //   const handleAddUser = async (user: User & { password?: string }) => {
// //     try {
// //       //envoie les données de l’utilisateur au serveur
// //       const res = await fetch("/api/users", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(user),
// //       });

// //       if (!res.ok) throw new Error("Erreur ajout utilisateur");

// //       fetchUsers(); // rafraîchir la table
// //       setShowForm(false);
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "40px" }}>
// //       <h1>Gestion des comptes</h1>
// //       <button onClick={() => setShowForm(true)}>Ajouter</button>

// //       {showForm && (
// //         <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "20px" }}>
// //           <SignupForm onCancel={() => setShowForm(false)} onSave={handleAddUser} />
// //         </div>
// //       )}

// //       <h2>Liste des utilisateurs</h2>
// //       <UsersTable users={users} />
// //     </div>
// //   );
// // }
// "use client";

// import { useState, useEffect } from "react";
// import SignupForm from "./components/SignupForm";
// import UsersTable from "./components/UsersTable";

// interface User {
//   name: string;
//   email: string;
// }

// export default function HomePage() {
//   const [showForm, setShowForm] = useState(false);
//   const [users, setUsers] = useState<User[]>([]);

//   // Récupérer les users depuis la base via API
//   const fetchUsers = async () => {
//     try {
//       const res = await fetch("/api/users"); // route GET
//       const data = await res.json();
//       setUsers(data);
//     } catch (error) {
//       console.error("Erreur fetch users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Ajouter un utilisateur via API POST
//   const handleAddUser = async (user: User & { password?: string }) => {
//     try {
//       const res = await fetch("/api/users", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(user),
//       });
//          const data = await res.json();
//       if (!res.ok) throw new Error("Erreur ajout utilisateur");

//       fetchUsers(); // rafraîchir la table
//       setShowForm(false);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>Gestion des comptes</h1>
//       <button onClick={() => setShowForm(true)}>Ajouter</button>

//       {showForm && (
//         <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "20px" }}>
//           <SignupForm onCancel={() => setShowForm(false)} onSave={handleAddUser} />
//         </div>
//       )}

//       <h2>Liste des utilisateurs</h2>
//       <UsersTable users={users} />
//     </div>
//   );
// }


//2 
// "use client";

// import { useState } from "react";
// import SignupForm from "./components/SignupForm";
// import UsersTable from "./components/UsersTable";

// interface User {
//   name: string;
//   email: string;
// }

// export default function HomePage() {
//   const [showForm, setShowForm] = useState(false);
//   const [refresh, setRefresh] = useState(0);

//   const handleAddUser = async (user: User & { password?: string }) => {
//     try {
//       const res = await fetch("/api/users", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(user),
//       });

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.error || "Erreur ajout utilisateur");

//       setRefresh(prev => prev + 1);
//       setShowForm(false);
//     } catch (error) {
//       console.error(error);
//     }
//   };
// const containerStyle: React.CSSProperties = {
//   padding: "40px",
//   fontFamily: "Arial, sans-serif",
//   backgroundColor: "#f4f6f9",
//   minHeight: "100vh",
// };

// const titleStyle: React.CSSProperties = {
//   marginBottom: "20px",
//   color: "#333",
// };

// const addButtonStyle: React.CSSProperties = {
//   backgroundColor: "#4CAF50",
//   color: "white",
//   padding: "10px 20px",
//   border: "none",
//   borderRadius: "6px",
//   cursor: "pointer",
//   fontWeight: "bold",
// };
 
//   const overlayStyle: React.CSSProperties = {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100vw",
//     height: "100vh",
//     backgroundColor: "rgba(0,0,0,0.5)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 1000,
//   };

//   const modalStyle: React.CSSProperties = {
//     backgroundColor: "#fff",
//     padding: "30px",
//     borderRadius: "8px",
//     width: "400px",
//     boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
//   };

//  return (
//   <div style={containerStyle}>
//     <h1 style={titleStyle}>Gestion des comptes</h1>

//     <button style={addButtonStyle} onClick={() => setShowForm(true)}>
//       + Ajouter
//     </button>

//     {showForm && (
//       <div style={overlayStyle}>
//         <div style={modalStyle}>
//           <SignupForm
//             onCancel={() => setShowForm(false)}
//             onSave={handleAddUser}
//           />
//         </div>
//       </div>
//     )}

//     <h2 style={{ marginTop: "40px" }}>Liste des utilisateurs</h2>
//     <UsersTable refresh={refresh} />
//   </div>
// );}



"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import SignupForm from "./components/SignupForm";
import UsersTable from "./components/UsersTable";

interface User {
  name: string;
  email: string;
  password?: string;
}

export default function HomePage() {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  //ADD USER 
  const addUserMutation = useMutation({
    mutationFn: async (user: User) => {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur ajout utilisateur");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] }); // refresh automatique UsersTable
      setShowForm(false);
    },
  });

  const handleAddUser = (user: User) => {
    addUserMutation.mutate(user);
  };

  const containerStyle: React.CSSProperties = {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  };

  const titleStyle: React.CSSProperties = {
    marginBottom: "20px",
    color: "#333",
  };

  const addButtonStyle: React.CSSProperties = {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  };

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
    padding: "30px",
    borderRadius: "8px",
    width: "400px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Gestion des comptes</h1>

      <button style={addButtonStyle} onClick={() => setShowForm(true)}>
        + Ajouter
      </button>

      {showForm && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <SignupForm
              onCancel={() => setShowForm(false)}
              onSave={handleAddUser} 
            />
          </div>
        </div>
      )}

      <h2 style={{ marginTop: "40px" }}>Liste des utilisateurs</h2>
      <UsersTable /> 
    </div>
  );
}
