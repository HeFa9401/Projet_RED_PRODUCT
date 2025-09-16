 import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Reset() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#494C4F]">
      {/* Logo */}
      <Logo />

      {/* Formulaire */}
      <div className="w-96 bg-white rounded-md shadow-lg p-6 mt-6">
        <h3 className="text-lg font-bold mb-4">Mot de passe oublié ?</h3>
        <p className="text-sm text-gray-600 mb-6">
          Entrez votre adresse e-mail ci-dessous et nous vous enverrons des
          instructions pour réinitialiser votre mot de passe.
        </p>

        <form className="space-y-6">
          <input
            type="email"
            placeholder="Votre e-mail"
            className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            className="w-full bg-[#1F2937] text-white py-2 rounded-md hover:bg-gray-800 transition"
          >
            Envoyer
          </button>
        </form>
      </div>

      {/* Lien retour */}
      <div className="text-center mt-4">
        <p className="text-sm text-white">
          Revenir à la{" "}
          <Link to="/login" className="text-yellow-400 underline hover:text-yellow-300">
            connexion
          </Link>
        </p>
      </div>
    </div>
  );
}