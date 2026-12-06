import { getErrorMessage } from '@/common/api/getErrorMessage';
import { showToast } from '@/common/ui/Toast';
import { useSignup } from '@/features/auth/hooks/useAuth';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Signup from './Signup';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signup = useSignup();

  const handleSignup = () => {
    if (!email || !password) {
      showToast('Please fill in all fields');
      return;
    }
    signup.mutate(
      { email: email.trim(), password },
      { onError: (error) => showToast(getErrorMessage(error, 'Signup failed. Please try again.')) },
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]">
      <Signup
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        onSignup={handleSignup}
        loading={signup.isPending}
      />
    </SafeAreaView>
  );
}
