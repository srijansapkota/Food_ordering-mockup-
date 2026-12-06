import { MY_ORDERS_QUERY_KEY } from '@/common/api/queryKeys';
import { useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

const CUSTOMER_ORDERS_ROUTE = '/orders';
const ORDER_ID_DATA_KEY = 'orderId';

let lastHandledNotificationId: string | null = null;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function readOrderId(response: Notifications.NotificationResponse) {
  const orderId = response.notification.request.content.data?.[ORDER_ID_DATA_KEY];
  return typeof orderId === 'string' ? orderId : undefined;
}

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
    if (!lastResponse) return;
    if (lastResponse.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const notificationId = lastResponse.notification.request.identifier;
    if (notificationId === lastHandledNotificationId) return;
    lastHandledNotificationId = notificationId;
    queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
    router.navigate({
      pathname: CUSTOMER_ORDERS_ROUTE,
      params: { orderId: readOrderId(lastResponse) },
    });
  }, [lastResponse, queryClient]);
}
