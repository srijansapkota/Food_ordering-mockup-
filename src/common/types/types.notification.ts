export type NotificationPreferenceState = {
  disabledUserIds: string[];
  disableFor: (userId: string) => void;
  enableFor: (userId: string) => void;
};
