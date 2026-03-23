import { useState } from 'react';
import DataTable from '../components/common/DataTable';
import CRUDForm from '../components/common/CRUDForm';
import Modal from '../components/common/Modal';
import { useData } from '../context/DataContext';
import { Plus, AlertTriangle } from 'lucide-react';

export default function ProductoraPage() {
  const { getData, create, update, remove } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({ nombre: '', estado: 'Activo', slogan: '', descripcion: '' });

  const productoras = getData('productoras');

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'estado', label: 'Estado' },
    { key: 'slogan', label: 'Slogan' },
    { key: 'descripcion', label: 'Descripción' },
    { key: 'createdAt', label: 'Fecha', format: (v) => new Date(v).toLocaleDateString() },
  ];

  const fields = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'estado', label: 'Estado', type: 'select', required: true, options: [
      { value: 'Activo', label: 'Activo' },
      { value: 'Inactivo', label: 'Inactivo' }
    ] },
    { name: 'slogan', label: 'Slogan', type: 'text', required: false },
    { name: 'descripcion', label: 'Descripción', type: 'textarea', required: false },
  ];

  const initialValues = { nombre: '', estado: 'Activo', slogan: '', descripcion: '' };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    if (editingItem) {
      update('productoras', editingItem.id, formValues);
    } else {
      create('productoras', formValues);
    }
    setLoading(false);
    setModalOpen(false);
    setEditingItem(null);
    setFormValues(initialValues);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    remove('productoras', itemToDelete.id);
    setDeleteModalOpen(false);
    setItemToDelete(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Productoras</h1>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormValues(initialValues);
            setModalOpen(true);
          }}
          className="flex items-center gap-2 bg-netflix-red text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          <Plus size={20} />
          Nueva Productora
        </button>
      </div>

      <div className="bg-netflix-dark border border-gray-700 rounded-lg overflow-hidden">
        <DataTable
          columns={columns}
          data={productoras}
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
        title={editingItem ? 'Editar Productora' : 'Nueva Productora'}
      >
        <CRUDForm
          fields={fields}
          values={formValues}
          onChange={(e) => {
            const { name, value } = e.target;
            setFormValues((prev) => ({ ...prev, [name]: value }));
            if (editingItem) {
              setEditingItem((prev) => ({ ...prev, [name]: value }));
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
            ¿Está seguro de eliminar la productora <strong>{itemToDelete?.nombre}</strong>?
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
