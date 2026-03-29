const API_URL = import.meta.env.VITE_API_URL;
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Film, Calendar, User, Tag } from 'lucide-react';

export default function CatalogPage() {
  const { getData } = useData();
  const media = getData('medias');
  const generos = getData('generos');
  const directores = getData('directores');
  const tipos = getData('tipos');
  const BASE_URL = API_URL;

  const getNombreById = (entity, id, fieldName = 'nombre') => {
    if (!id) return '-';
    const items = getData(entity);

    if (typeof id === 'object') {
      return id[fieldName] || '-';
    }

    const item = items.find((i) =>
      i.id === id ||
      i._id === id ||
      i.id === parseInt(id) ||
      i._id === String(id)
    );

    return item ? item[fieldName] : '-';
  };

  if (media.length === 0) {
    return (
      <div className="min-h-screen bg-netflix-bg flex items-center justify-center">
        <div className="text-center">
          <Film size={64} className="mx-auto text-gray-500 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No hay contenido disponible</h2>
          <p className="text-gray-400">Pronto habrá películas y series para ti.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-netflix-bg">
      <header className="bg-netflix-dark py-8 px-6 border-b border-gray-800">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-netflix-red">IUcine</h1>
            <p className="text-gray-400 mt-1">Catálogo de contenido</p>
          </div>
          <Link
            to="/login"
            className="bg-netflix-red text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Iniciar Sesión
          </Link>
        </div>
      </header>

      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {media.map((item) => (
            <div
              key={item.id}
              className="bg-netflix-dark border border-gray-700 rounded-lg overflow-hidden hover:border-netflix-red transition group"
            >
              <div className="aspect-video bg-gray-800 relative overflow-hidden">
                {item.portada ? (
                  <img
                    src={`${BASE_URL}${item.portada}`}
                    alt={item.titulo}
                    className="w-full h-full object-contain group-hover:scale-105 transition"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div
                  className="absolute inset-0 bg-gray-700 flex items-center justify-center"
                  style={{ display: item.portada ? 'none' : 'flex' }}
                >
                  <Film size={48} className="text-gray-500" />
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-white mb-2">{item.titulo}</h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="flex items-center gap-1 text-sm text-gray-400">
                    <Calendar size={14} />
                    {item.anioEstreno}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  <p className="flex items-center gap-2 text-sm">
                    <User size={14} className="text-gray-500" />
                    <span className="text-gray-400">Director:</span>
                    <span className="text-white">{getNombreById('directores', item.director, 'nombres')}</span>
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <Tag size={14} className="text-gray-500" />
                    <span className="text-gray-400">Género:</span>
                    <span className="text-white">{getNombreById('generos', item.genero)}</span>
                  </p>
                </div>

                <p className="text-gray-400 text-sm line-clamp-3">{item.sinopsis}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
