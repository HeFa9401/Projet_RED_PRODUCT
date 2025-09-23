import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";

export default function Login() {
  const navigate = useNavigate();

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
            Connectez-vous en tant qu’Admin
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/dashboard");
            }}
            className="space-y-6"
          >
            <input
              type="email"
              placeholder="E-mail"
              className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />

            <input
              type="password"
              placeholder="Mot de passe"
              className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="mr-2" />
              <label htmlFor="remember" className="text-gray-600 text-sm">
                Gardez-moi connecté
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1F2937] text-white py-2 rounded-md hover:bg-gray-800 transition"
            >
              Se connecter
            </button>
          </form>
        </div>

        {/* Liens */}
        <div className="text-center mt-4">
          <Link
            to="/reset"
            className="text-yellow-400 underline hover:text-yellow-300"
          >
            Mot de passe oublié ?
          </Link>
          <p className="text-sm mt-2 text-white">
            Vous n’avez pas de compte ?{" "}
            <Link
              to="/register"
              className="text-yellow-400 underline hover:text-yellow-300"
            >
              S’inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
