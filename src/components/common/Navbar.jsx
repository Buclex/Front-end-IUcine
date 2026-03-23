import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-netflix-dark border-b border-gray-800 px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-semibold">Bienvenido, {user?.username}</h2>
      <div className="flex gap-3">
        <Link
          to="/catalog"
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
        >
          Ver Catálogo
        </Link>
        <button
          onClick={logout}
          className="bg-netflix-red text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}
