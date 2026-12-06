import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { apiClient } from '@/common/api/client';
import { MY_ORDERS_QUERY_KEY } from '@/common/api/queryKeys';
import { getErrorMessage } from '@/common/api/getErrorMessage';
import { useMyProfile } from '@/common/api/useMyProfile';
import useItemsStore from '@/common/storage/useItemsStore';
import { Item } from '@/common/types/types.storage';
import { calculateTotal } from '@/common/ui/price';
import { showToast } from '@/common/ui/Toast';

export const useCartScreen = () => {
  const queryClient = useQueryClient();
  const { items, reduceItem, addItem, resetItems } = useItemsStore();
  const profileQuery = useMyProfile();
  const [isCheckingProfile, setIsCheckingProfile] = useState(false);
  const [showProfileRequiredModal, setShowProfileRequiredModal] = useState(false);

  const placeOrder = useMutation({
    mutationFn: () =>
      apiClient.post('/orders', {
        items: items.map((item) => ({ menuItemId: item.id, quantity: item.quantity ?? 1 })),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
      resetItems();
      showToast('Order placed successfully');
    },
    onError: (error) => showToast(getErrorMessage(error, 'Failed to place order. Please try again.')),
  });

  const isSubmitting = isCheckingProfile || placeOrder.isPending;
  const totalItems = items.reduce((sum, item) => sum + (item.quantity ?? 0), 0);
  const cartTotal = calculateTotal(items);

  const handleSubstraction = (id: number) => {
    reduceItem(id);
    showToast('Item removed from the cart');
  };

  const handleAddition = (item: Item) => {
    addItem({
      id: item.id,
      price: item.price,
      title: item.title,
      category: item.category,
      image: item.image,
    });
  };

  const handleCheckout = async () => {
    if (isSubmitting) return;
    setIsCheckingProfile(true);
    const result = await profileQuery.refetch();
    setIsCheckingProfile(false);

    const profile = result.data;
    if (result.isError || !profile) {
      showToast('Could not check your profile. Please try again.');
      return;
    }
    if (!profile.name || !profile.address || !profile.phoneno) {
      setShowProfileRequiredModal(true);
      return;
    }
    placeOrder.mutate();
  };

  const closeProfileRequiredModal = () => setShowProfileRequiredModal(false);

  return {
    totalItems,
    cartTotal,
    handleSubstraction,
    handleAddition,
    handleCheckout,
    isSubmitting,
    items,
    showProfileRequiredModal,
    closeProfileRequiredModal,
  };
};
