export default function CRUDForm({
  fields,
  values,
  onChange,
  onSubmit,
  onCancel,
  isEditing,
  loading
}) {
  const renderField = (field) => {
    switch (field.type) {
      case 'select':
        return (
          <select
            name={field.name}
            value={values[field.name] || ''}
            onChange={onChange}
            className="w-full px-4 py-2 bg-netflix-gray border border-gray-600 rounded focus:outline-none focus:border-netflix-red text-white"
            required={field.required}
          >
            <option value="">Seleccionar...</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            name={field.name}
            value={values[field.name] || ''}
            onChange={onChange}
            rows={field.rows || 4}
            className="w-full px-4 py-2 bg-netflix-gray border border-gray-600 rounded focus:outline-none focus:border-netflix-red text-white"
            required={field.required}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            name={field.name}
            value={values[field.name] || ''}
            onChange={onChange}
            className="w-full px-4 py-2 bg-netflix-gray border border-gray-600 rounded focus:outline-none focus:border-netflix-red text-white"
            required={field.required}
          />
        );

      case 'file':
        return (
          <input
            type="file"
            name={field.name}
            onChange={onChange}
            className="w-full px-4 py-2 bg-netflix-gray border border-gray-600 rounded focus:outline-none focus:border-netflix-red text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-netflix-red file:text-white hover:file:bg-red-700"
            required={field.required}
            accept="image/*"
          />
        );

      default:
        return (
          <input
            type={field.type || 'text'}
            name={field.name}
            value={values[field.name] || ''}
            onChange={onChange}
            className="w-full px-4 py-2 bg-netflix-gray border border-gray-600 rounded focus:outline-none focus:border-netflix-red text-white"
            required={field.required}
          />
        );
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {renderField(field)}
        </div>
      ))}

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-netflix-red text-white py-2 px-4 rounded font-semibold hover:bg-red-700 transition disabled:opacity-50"
        >
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-600 text-white py-2 px-4 rounded font-semibold hover:bg-gray-500 transition"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
