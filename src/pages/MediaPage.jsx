import { useState } from 'react';
import DataTable from '../components/common/DataTable';
import CRUDForm from '../components/common/CRUDForm';
import Modal from '../components/common/Modal';
import { useData } from '../context/DataContext';
import { Plus, AlertTriangle } from 'lucide-react';

export default function MediaPage() {
  const { getData, create, update, remove } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    serial: '',
    titulo: '',
    sinopsis: '',
    url: '',
    portada: '',
    anioEstreno: '',
    genero: '',
    director: '',
    productora: '',
    tipo: ''
  });

  const media = getData('medias');
  const generos = getData('generos');
  const directores = getData('directores');
  const productoras = getData('productoras');
  const tipos = getData('tipos');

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

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'serial', label: 'Serial' },
    { key: 'titulo', label: 'Título' },
    { key: 'anioEstreno', label: 'Año Estreno' },
    {
      key: 'portada',
      label: 'Portada',
      format: (v) => v || '-'
    },
    { key: 'genero', label: 'Género', format: (v) => getNombreById('generos', v) },
    { key: 'director', label: 'Director', format: (v) => getNombreById('directores', v, 'nombres') },
    { key: 'productora', label: 'Productora', format: (v) => getNombreById('productoras', v) },
    { key: 'tipo', label: 'Tipo', format: (v) => getNombreById('tipos', v) },
    { key: 'createdAt', label: 'Fecha', format: (v) => new Date(v).toLocaleDateString() },
  ];

  const fields = [
    { name: 'serial', label: 'Serial', type: 'text', required: true },
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    { name: 'sinopsis', label: 'Sinopsis', type: 'textarea', required: false },
    { name: 'url', label: 'URL', type: 'text', required: true },
    { name: 'portada', label: 'Portada', type: 'file', required: false },
    { name: 'anioEstreno', label: 'Año Estreno', type: 'number', required: true },
    {
      name: 'genero',
      label: 'Género',
      type: 'select',
      required: true,
      options: generos.map((g) => ({ value: g._id || g.id, label: g.nombre }))
    },
    {
      name: 'director',
      label: 'Director',
      type: 'select',
      required: true,
      options: directores.map((d) => ({ value: d._id || d.id, label: d.nombres || d.nombre }))
    },
    {
      name: 'productora',
      label: 'Productora',
      type: 'select',
      required: true,
      options: productoras.map((p) => ({ value: p._id || p.id, label: p.nombre }))
    },
    {
      name: 'tipo',
      label: 'Tipo',
      type: 'select',
      required: true,
      options: tipos.map((t) => ({ value: t._id || t.id, label: t.nombre }))
    },
  ];

  const initialValues = {
    serial: '',
    titulo: '',
    sinopsis: '',
    url: '',
    portada: '',
    anioEstreno: '',
    genero: '',
    director: '',
    productora: '',
    tipo: ''
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(formValues).forEach(key => {
        if (formValues[key] instanceof File) {
          formData.append(key, formValues[key]);
        } else {
          formData.append(key, formValues[key]);
        }
      });
      formData.set('anioEstreno', parseInt(formValues.anioEstreno, 10) || 0);

      setLoading(true);
      if (editingItem) {
        await update('media', editingItem.id, formData);
      } else {
        await create('media', formData);
      }
      setLoading(false);
      setModalOpen(false);
      setEditingItem(null);
      setFormValues(initialValues);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormValues({
      serial: item.serial || '',
      titulo: item.titulo || '',
      sinopsis: item.sinopsis || '',
      url: item.url || '',
      portada: item.portada || '',
      anioEstreno: item.anioEstreno || '',
      genero: item.genero || '',
      director: item.director || '',
      productora: item.productora || '',
      tipo: item.tipo || ''
    });
    setModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await remove('media', itemToDelete.id);
      setDeleteModalOpen(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Media</h1>
        <button
          onClick={() => {
            setEditingItem(null);
            setModalOpen(true);
          }}
          className="flex items-center gap-2 bg-netflix-red text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          <Plus size={20} />
          Nuevo Media
        </button>
      </div>

      <div className="bg-netflix-dark border border-gray-700 rounded-lg overflow-hidden">
        <DataTable
          columns={columns}
          data={media}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        title={editingItem ? 'Editar Media' : 'Nuevo Media'}
      >
        <CRUDForm
          fields={fields}
          values={formValues}
          onChange={(e) => {
            const { name, type, value, files } = e.target;
            const newValue = type === 'file' ? files[0] : value;
            setFormValues((prev) => ({ ...prev, [name]: newValue }));
            if (editingItem) {
              setEditingItem((prev) => ({ ...prev, [name]: newValue }));
            }
          }}
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingItem(null);
            setFormValues(initialValues);
          }}
          isEditing={!!editingItem}
          loading={loading}
        />
      </Modal>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
        title="Confirmar Eliminación"
      >
        <div className="flex items-center gap-4">
          <AlertTriangle className="text-red-500" size={48} />
          <p>
            ¿Está seguro de eliminar <strong>{itemToDelete?.titulo}</strong>?
            Esta acción no se puede deshacer.
          </p>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={confirmDelete}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded font-semibold hover:bg-red-700 transition"
          >
            Eliminar
          </button>
          <button
            onClick={() => {
              setDeleteModalOpen(false);
              setItemToDelete(null);
            }}
            className="flex-1 bg-gray-600 text-white py-2 px-4 rounded font-semibold hover:bg-gray-500 transition"
          >
            Cancelar
          </button>
        </div>
      </Modal>
    </div>
  );
}
