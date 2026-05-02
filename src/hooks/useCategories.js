import { useState, useEffect } from 'react';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/categories');
      const data = await res.json();
      
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to load categories');
      }
      
      setCategories(data.data.categories || []);
      setSubcategories(data.data.subcategories || []);
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const getSubcategoriesByCategory = (categoryId) => {
    return subcategories.filter(sub => sub.category_id === categoryId);
  };

  return {
    categories,
    subcategories,
    loading,
    error,
    getSubcategoriesByCategory,
    refetch: fetchCategories
  };
}
