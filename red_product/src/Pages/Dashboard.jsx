import React, { useEffect, useState } from "react";
import {
  Home,
  Hotel,
  Bell,
  LogOut,
  Search,
  Mail,
  User,
  Building2,
  FileText,
  Monitor, // 🖥 pour Liste des Hôtels
  Edit,
  Trash2,
} from "lucide-react";
import Logo from "./Logo";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardCardsDefault = [
    { icon: Mail, color: "#A88ADD", title: "Formulaires", value: 125 },
    { icon: Mail, color: "#F90000", title: "E-mails", value: 25 },
    {
      icon: () => <span className="font-bold text-white">P</span>,
      color: "#0CC2AA",
      title: "Messages",
      value: 40,
    },
    {
      icon: () => <span className="font-bold text-white">P</span>,
      color: "#9C27B0",
      title: "Hôtels",
      value: 40,
    },
    {
      icon: () => <span className="font-bold text-white">👤👤</span>,
      color: "#FCC100",
      title: "Utilisateurs",
      value: 600,
    },
    {
      icon: () => <span className="font-bold text-white">👤👤</span>,
      color: "#1565C0",
      title: "Entités",
      value: 2,
    },
  ];

  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [dashboardCards] = useState(dashboardCardsDefault);
  const [hotels, setHotels] = useState([]);

  // Charger les hôtels depuis le backend Laravel
  const fetchHotels = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/hotels");
      setHotels(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des hôtels:", error.message);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // recharger après ajout via AjoutHotel
  useEffect(() => {
    if (location.state && location.state.activeMenu) {
      setActiveMenu(location.state.activeMenu);
      fetchHotels();
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  // Suppression d’un hôtel
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet hôtel ?")) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/hotels/${id}`);
        setHotels((prev) => prev.filter((h) => h.id !== id));
      } catch (error) {
        console.error("Erreur suppression hôtel:", error.message);
        alert("Impossible de supprimer l’hôtel");
      }
    }
  };

  // Redirection vers édition (AjoutHotel avec id)
  const handleEdit = (id) => {
    navigate(`/ajout-hotel`, { state: { hotelId: id } });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className="relative w-64 text-white flex flex-col justify-between p-6 bg-cover bg-center"
        style={{
          backgroundImage: "url('public/sidebar-bg.jpg')",
        }}
      >
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-[#494C4F]/65"></div>

        {/* Contenu Sidebar */}
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
            </div>

            <p className="uppercase text-xs text-gray-300 mb-4 mt-6">
              Principal
            </p>

            <nav className="flex flex-col gap-2">
              {/* Dashboard */}
              <button
                onClick={() => setActiveMenu("dashboard")}
                className={`flex items-center h-[48px] px-[24px] gap-[26px] rounded-md ${
                  activeMenu === "dashboard"
                    ? "bg-white text-[#494C4F] font-semibold"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Home className="w-[23px] h-[23px]" />
                <span>Dashboard</span>
              </button>

              {/* Liste des hôtels */}
              <button
                onClick={() => setActiveMenu("hotels")}
                className={`flex items-center h-[48px] px-[24px] gap-[26px] rounded-md ${
                  activeMenu === "hotels"
                    ? "bg-white text-[#494C4F] font-semibold"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Monitor className="w-[23px] h-[23px]" />
                <span>Liste des Hôtels</span>
              </button>
            </nav>
          </div>

          {/* Profil en bas */}
          <div className="border-t border-gray-400 pt-4 mt-6 flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profil"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-medium">Fatou Helene</p>
              <p className="text-sm text-green-400">● en ligne</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800">
              {activeMenu === "dashboard" ? "Dashboard" : "Liste des hôtels"}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-gray-100 rounded-lg px-3 py-1">
                <Search size={16} className="text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Recherche"
                  className="bg-transparent outline-none text-sm"
                />
              </div>
              <Bell size={20} className="text-gray-600" />
              <img
                src="https://i.pravatar.cc/35"
                alt="Profil"
                className="w-9 h-9 rounded-full border"
              />
              <LogOut size={20} className="text-red-500 cursor-pointer" />
            </div>
          </div>
        </header>

        {/* Sous-topbar */}
        <div className="bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center">
          {activeMenu === "dashboard" ? (
            <div>
              <h2 className="text-lg font-semibold">
                Bienvenue sur RED Product
              </h2>
              <p className="text-gray-600 text-sm">
                Lorem ipsum dolor sit amet consectetur.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold">Hôtels {hotels.length}</h2>
              <button
                onClick={() => navigate("/ajout-hotel")}
                className="font-bold text-gray-700 bg-white px-4 py-2 rounded-lg shadow hover:opacity-95"
              >
                + Créer un nouveau hôtel
              </button>
            </>
          )}
        </div>

        {/* Content */}
        <main className="flex-1 p-6">
          {activeMenu === "dashboard" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dashboardCards.map((card, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-white shadow rounded-lg p-4"
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: card.color }}
                  >
                    {typeof card.icon === "function" ? (
                      <card.icon />
                    ) : (
                      <card.icon size={22} />
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-semibold">
                      {card.value} {card.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      Je ne sais pas quoi mettre
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeMenu === "hotels" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="bg-white shadow rounded-lg overflow-hidden"
                >
                  <img
                    src={
                      hotel.photo_url
                        ? hotel.photo_url
                        : "https://via.placeholder.com/400x200?text=Aucune+Image"
                    }
                    alt={hotel.nom || hotel.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-500">{hotel.adresse}</p>
                    <h3 className="text-lg font-semibold">{hotel.nom}</h3>
                    <p className="text-blue-600 font-bold">
                      {hotel.prix_par_nuit
                        ? `${hotel.prix_par_nuit} ${hotel.device || "XOF"}`
                        : "Prix non défini"}
                    </p>

                    {/* Icônes Modifier et Supprimer */}
                    <div className="flex justify-end gap-3 mt-3">
                      <button
                        onClick={() => handleEdit(hotel.id)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(hotel.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
