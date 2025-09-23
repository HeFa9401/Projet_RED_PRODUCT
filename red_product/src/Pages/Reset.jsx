import { useState } from "react";
import axios from "axios";
import Logo from "./Logo";

export default function Reset() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await axios.post("http://127.0.0.1:8000/api/forgot-password", { email });
      setMessage("✅ Un code a été envoyé à votre email.");
    } catch (error) {
      setMessage("❌ " + (error.response?.data?.message || "Erreur lors de l’envoi du code."));
    } finally {
      setLoading(false);
    }
  };

  return (
<div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
      style={{
        backgroundImage: "url('public/sidebar-bg.jpg')", // même image que la sidebar
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-[#494C4F]/65"></div>

      {/* Contenu */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <Logo />

        {/* Formulaire */}
        <div className="w-96 h-[350px] bg-white rounded-md shadow-lg p-6 mt-6">
          <h2 className="text-center text-gray-600 mb-8">
            Réinitialiser le mot de passe
          </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Votre email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-700 hover:bg-gray-800 text-white py-2 px-4 rounded-lg transition"
          >
            {loading ? "Envoi..." : "Recevoir le code"}
          </button>
        </form>
        {message && (
          <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
        )}
      </div>
    </div>
    </div>
  );
}
