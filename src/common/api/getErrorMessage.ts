import axios from 'axios';

export function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) return fallback;
  if (!error.response) return "Can't reach the server. Please try again.";
  const message = error.response.data?.message;
  return (Array.isArray(message) ? message[0] : message) ?? fallback;
}