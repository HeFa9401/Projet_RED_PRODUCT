import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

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
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, photo: file });
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const removePhoto = () => {
    setForm({ ...form, photo: null });
    setPreview(null);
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
      if (form.photo) {
        formData.append("photo", form.photo);
      }

      await axios.post("http://127.0.0.1:8000/api/hotels", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Hôtel ajouté avec succès !");
      navigate("/dashboard");
    } catch (error) {
      console.error("Erreur ajout hôtel:", error.response?.data || error);
      alert("Erreur lors de l'ajout d'un hotel");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center text-gray-700 hover:text-black"
        >
          <ArrowLeft className="mr-2" />
        </button>
        <h1 className="text-xl font-bold">Créer un nouvel hôtel</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="nom"
          placeholder="Nom de l'hôtel"
          value={form.nom}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="adresse"
          placeholder="Adresse"
          value={form.adresse}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          name="prix_par_nuit"
          placeholder="Prix par nuit"
          value={form.prix_par_nuit}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <select
          name="device"
          value={form.device}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="XOF">XOF</option>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
        </select>

        {/* Champ photo custom cliquable */}
        <div>
          <label className="block text-gray-700 mb-1">Ajouter une photo</label>
          <div className="border-dashed border-2 border-gray-400 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="photo"
            />
            <label htmlFor="photo" className="cursor-pointer text-blue-600">
              📷 ajouter une image
            </label>
          </div>

          {/* Prévisualisation */}
          {preview && (
            <div className="mt-3 relative">
              <img
                src={preview}
                alt="Prévisualisation"
                className="w-40 h-40 object-cover rounded-lg border"
              />
              <button
                type="button"
                onClick={removePhoto}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full px-2 py-1 text-xs"
              >
                ❌
              </button>
            </div>
          )}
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
  );
}
