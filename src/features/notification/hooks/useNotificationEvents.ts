import { useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

const MY_ORDERS_QUERY_KEY = ['my-orders'];
const CUSTOMER_ORDERS_ROUTE = '/orders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export function useNotificationEvents() {
  const queryClient = useQueryClient();
  const lastResponse = Notifications.useLastNotificationResponse();

  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(() => {
      queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
    });
    return () => subscription.remove();
  }, [queryClient]);

  useEffect(() => {
    if (lastResponse?.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
    router.navigate(CUSTOMER_ORDERS_ROUTE);
  }, [lastResponse, queryClient]);
}