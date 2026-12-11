import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { apiClient } from '@/common/api/client';
import { showToast } from '@/common/ui/Toast';
import { Category, MenuItem } from '@/features/customer/menu/types/menu.types';

export const useIndexMenu = () => {
  const [selectedId, setSelectedId] = useState(0); 

  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await apiClient.get<Category[]>('/categories')).data,
  });

  const menu = useQuery({
    queryKey: ['menu', selectedId],
    queryFn: async () =>
      (await apiClient.get<MenuItem[]>('/menu', {
        params: selectedId === 0 ? {} : { categoryId: selectedId },
      })).data,
    placeholderData: keepPreviousData, 
  });

  useEffect(() => {
    if (categories.isError) showToast('Failed to load categories');
  }, [categories.isError]);

  useEffect(() => {
    if (menu.isError) showToast('Failed to load menu');
  }, [menu.isError]);

  return {
    selectedId,
    setSelectedId,
    filterOptions: categories.data ?? [],
    filteredMenu: menu.data ?? [],
    loading: menu.isPending,
  };
};