import { showToast } from '@/common/ui/Toast';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLogin } from '../hooks/useAuth';
import { getErrorMessage } from '@/common/api/getErrorMessage';
import LogIn from './LogIn';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useLogin();

  const handleLogin = () => {
     if (!email || !password) {
       showToast('Please fill in all fields');
       return;
     }
     login.mutate(
       { email: email.trim(), password },
       { onError: (error) => showToast(getErrorMessage(error, 'Login failed. Please try again.')) },
     );
   };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]">
      <LogIn
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        onLogin={handleLogin}
        loading={login.isPending}
      />
    </SafeAreaView>
  );
}