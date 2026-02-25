"use client";

import { useState } from "react";

interface Props {
  onCancel: () => void;
  onSave: (user: { name: string; email: string; password: string }) => void;
}

export default function SignupForm({ onCancel, onSave }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, email, password }); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Créer un compte</h2>

      <input
        type="text"
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button type="button" onClick={onCancel}>
          Annuler
        </button>
        <button type="submit">Enregistrer</button>
      </div>
    </form>
  );
}