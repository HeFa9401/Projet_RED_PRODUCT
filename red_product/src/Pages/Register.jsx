import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
      style={{
        backgroundImage: "url('public/sidebar-bg.jpg')", // même image que sidebar
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-[#494C4F]/65"></div>

      {/* Contenu */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <Logo />

        {/* Formulaire */}
        <div className="w-96 bg-white rounded-md shadow-lg p-6 mt-6">
          <h2 className="text-center text-gray-600 mb-6">
            Inscrivez-vous en tant qu’Admin
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/dashboard");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block mb-1 text-gray-600">Nom</label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600">E-mail</label>
              <input
                type="email"
                className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600">Mot de passe</label>
              <input
                type="password"
                className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="terms" className="mr-2" required />
              <label htmlFor="terms" className="text-gray-600 text-sm">
                Accepter les termes et la politique
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1F2937] text-white py-2 rounded-md hover:bg-gray-800 transition"
            >
              S’inscrire
            </button>
          </form>
        </div>

        {/* Lien vers login */}
        <div className="text-center mt-4">
          <p className="text-sm text-white">
            Vous avez déjà un compte ?{" "}
            <Link
              to="/login"
              className="text-yellow-400 underline hover:text-yellow-300"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
