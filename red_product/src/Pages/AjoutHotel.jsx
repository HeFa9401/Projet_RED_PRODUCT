import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AjoutHotel() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: "",
    email: "",
    adresse: "",
    telephone: "",
    prix_par_nuit: "",
    device: "XOF",
    photo: null,
  });

  const handleFile = (e) => {
    setForm((f) => ({ ...f, photo: e.target.files[0] }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("nom", form.nom);
      formData.append("email", form.email);
      formData.append("adresse", form.adresse);
      formData.append("telephone", form.telephone);
      formData.append("prix_par_nuit", form.prix_par_nuit);
      formData.append("device", form.device);
      if (form.photo) formData.append("photo", form.photo);

      await axios.post("http://127.0.0.1:8000/api/hotels", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Hôtel ajouté avec succès !");
      navigate("/dashboard", { state: { activeMenu: "hotels" } });

    } catch (error) {
      console.error("Erreur ajout hôtel:", error.response?.data || error.message);
      alert("Erreur lors de l’ajout de l’hôtel");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center text-gray-700 hover:text-black"
          >
            <ArrowLeft className="mr-2" />
          </button>
          <h1 className="text-xl font-bold">CRÉER UN NOUVEAU HÔTEL</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-lg p-6 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nom de l'hôtel</label>
              <input
                name="nom"
                value={form.nom}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Adresse</label>
              <input
                name="adresse"
                value={form.adresse}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">E-mail</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Téléphone</label>
              <input
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Prix par nuit</label>
              <input
                name="prix_par_nuit"
                type="number"
                value={form.prix_par_nuit}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Devise</label>
              <select
                name="device"
                value={form.device}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option value="XOF">XOF (CFA)</option>
                <option value="EUR">EUR (€)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="w-full"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 rounded text-white font-bold"
              style={{ backgroundColor: "#555555" }}
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
