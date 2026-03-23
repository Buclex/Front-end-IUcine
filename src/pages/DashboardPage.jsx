import { useData } from '../context/DataContext';

export default function DashboardPage() {
  const { data } = useData();

  const stats = [
    { label: 'Géneros', count: data.generos?.length || 0, icon: '🎬' },
    { label: 'Directores', count: data.directores?.length || 0, icon: '🎥' },
    { label: 'Productoras', count: data.productoras?.length || 0, icon: '🏢' },
    { label: 'Tipos', count: data.tipos?.length || 0, icon: '📁' },
    { label: 'Media', count: data.medias?.length || 0, icon: '🎞️' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-netflix-dark border border-gray-700 rounded-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-4xl font-bold mt-2">{stat.count}</p>
              </div>
              <span className="text-4xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
