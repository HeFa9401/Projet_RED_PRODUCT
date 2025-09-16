export default function Logo() {
  return (
    <div className="flex items-center space-x-2">
      <img
        src="/logo.png" // mets ton vrai chemin de logo ici
        alt="RED PRODUCT"
        className="w-10 h-10"
      />
      <span className="text-white text-xl font-bold">RED PRODUCT</span>
    </div>
  );
}
