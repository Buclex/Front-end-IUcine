const API_URL = import.meta.env.VITE_API_URL;
import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const ENTITIES = ['generos', 'directores', 'productoras', 'tipos', 'medias'];
const BASE_URL = API_URL;

const resolveApiEntity = (entity) => {
  if (entity === 'media') return 'medias';
  if (entity === 'medias') return 'medias';
  return entity;
};

export function DataProvider({ children }) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const normalizeItem = (item) => {
    if (!item) return item;
    const normalizedId = item.id || item._id;
    return {
      ...item,
      id: normalizedId,
      _id: normalizedId,
    };
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const results = await Promise.all(
        ENTITIES.map(async (entity) => {
          try {
            const response = await fetch(`${BASE_URL}/api/${resolveApiEntity(entity)}`);
            if (!response.ok) throw new Error(`${entity} fetch failed`);
            const list = await response.json();
            if (!Array.isArray(list)) return [];
            return list.map(normalizeItem);
          } catch (error) {
            console.error(`Error loading ${entity}:`, error);
            return [];
          }
        })
      );
      const newData = {};
      ENTITIES.forEach((entity, i) => {
        newData[entity] = results[i];
      });
      setData(newData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const getData = (entity) => {
    const resolved = entity === 'media' ? 'medias' : entity;
    return data[resolved] || [];
  };

  const getById = (entity, id) => {
    const resolved = entity === 'media' ? 'medias' : entity;
    const items = data[resolved] || [];
    return items.find((item) => item.id === id || item.id === parseInt(id));
  };

  const create = async (entity, newItem) => {
    const mappedEntity = entity === 'media' ? 'medias' : entity;
    const isFormData = newItem instanceof FormData;
    const response = await fetch(`${BASE_URL}/api/${resolveApiEntity(entity)}`, {
      method: 'POST',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? newItem : JSON.stringify(newItem),
    });
    if (!response.ok) throw new Error('Error creating');
    const createdItem = normalizeItem(await response.json());
    setData((prev) => ({
      ...prev,
      [mappedEntity]: [...(prev[mappedEntity] || []), createdItem],
    }));
    return createdItem;
  };

  const update = async (entity, id, updates) => {
    const mappedEntity = entity === 'media' ? 'medias' : entity;
    const entityId = id || updates.id;
    const isFormData = updates instanceof FormData;
    const response = await fetch(`${BASE_URL}/api/${resolveApiEntity(entity)}/${entityId}`, {
      method: 'PUT',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? updates : JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Error updating');
    const updatedItem = normalizeItem(await response.json());
    setData((prev) => ({
      ...prev,
      [mappedEntity]: (prev[mappedEntity] || []).map((item) =>
        item.id === entityId || item.id === parseInt(entityId) ? updatedItem : item
      ),
    }));
    return updatedItem;
  };

  const remove = async (entity, id) => {
    const mappedEntity = entity === 'media' ? 'medias' : entity;
    const response = await fetch(`${BASE_URL}/api/${resolveApiEntity(entity)}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error deleting');
    setData((prev) => ({
      ...prev,
      [mappedEntity]: (prev[mappedEntity] || []).filter(
        (item) => item.id !== id && item.id !== parseInt(id)
      ),
    }));
  };

  const getRelatedData = (entity, foreignKey, id) => {
    const items = data[entity] || [];
    if (!id) return items;
    return items.filter((item) => item[foreignKey] === id || item[foreignKey] === parseInt(id));
  };

  return (
    <DataContext.Provider value={{
      data,
      loading,
      getData,
      getById,
      create,
      update,
      remove,
      getRelatedData,
      reload: loadData
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

export { ENTITIES };
