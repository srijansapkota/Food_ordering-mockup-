import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { apiClient } from '@/common/api/client';
import { getErrorMessage } from '@/common/api/getErrorMessage';
import { Profile, ProfileFields } from '@/common/types/types.userState';
import { showToast } from '@/common/ui/Toast';

type FieldErrors = Partial<ProfileFields>;
type CurrentProfile = Pick<Profile, 'name' | 'address' | 'phoneno'>;

const PHONE_LENGTH = 10;

export const useEditProfile = (current: CurrentProfile) => {
  const queryClient = useQueryClient();
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phoneno, setPhoneno] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});

  const updateProfile = useMutation({
    mutationFn: async (fields: ProfileFields) =>
      (await apiClient.patch<Profile>('/users/me', fields)).data,
  });

  const isSubmitting = updateProfile.isPending;

  const open = () => {
    setName(current.name ?? '');
    setAddress(current.address ?? '');
    setPhoneno(current.phoneno ?? '');
    setErrors({});
    setIsVisible(true);
  };

  const close = () => {
    if (isSubmitting) return;
    setIsVisible(false);
  };

  const setPhonenoDigitsOnly = (value: string) => {
    setPhoneno(value.replace(/[^0-9]/g, ''));
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!address.trim()) next.address = 'Address is required';
    if (!phoneno.trim()) next.phoneno = 'Phone number is required';
    else if (phoneno.length !== PHONE_LENGTH) next.phoneno = `Phone number must be ${PHONE_LENGTH} digits`;
    return next;
  };

  const submit = () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    updateProfile.mutate(
      { name: name.trim(), address: address.trim(), phoneno },
      {
        onSuccess: (profile) => {
          queryClient.setQueryData(['my-profile'], profile);
          showToast('Updated successfully');
          setIsVisible(false);
        },
        onError: (error) => showToast(getErrorMessage(error, 'Failed to update, try again later')),
      },
    );
  };

  return {
    isVisible,
    open,
    close,
    name,
    setName,
    address,
    setAddress,
    phoneno,
    setPhoneno: setPhonenoDigitsOnly,
    errors,
    isSubmitting,
    submit,
  };
};
