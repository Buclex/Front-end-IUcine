import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/dashboard/generos', label: 'Géneros', icon: '🎬' },
    { path: '/dashboard/directores', label: 'Directores', icon: '🎥' },
    { path: '/dashboard/productoras', label: 'Productoras', icon: '🏢' },
    { path: '/dashboard/tipos', label: 'Tipos', icon: '📁' },
    { path: '/dashboard/media', label: 'Media', icon: '🎞️' },
    { path: '/catalog', label: 'Ver Catálogo', icon: '🎬' },
  ];

  return (
    <aside className="w-64 bg-netflix-dark min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-netflix-red">IUcine Admin</h1>
        <p className="text-sm text-gray-400">Panel de Control</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-netflix-gray hover:text-white transition"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
