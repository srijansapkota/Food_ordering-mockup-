# Food Ordering Mockup

A restaurant food-ordering mockup built with React Native (Expo). Customers browse a menu, add items to a cart and place orders; an admin reviews and approves orders to confirm them. Billing/payment is not implemented.

## Tech stack

- Expo SDK 56, Expo Router, React Native 0.85, NativeWind (Tailwind)
- Firebase (Authentication + Cloud Firestore) via `@react-native-firebase`
- Zustand, TanStack Query, MMKV
- Cloudinary for menu images

## Prerequisites

- Node.js 20+ and Yarn or npm
- A Firebase project with **Email/Password** auth and **Firestore** enabled
- An Android app registered in Firebase with package name `com.sri_jan.billingdemo`
- `google-services.json` from that Firebase app in the project root
- A Cloudinary account (cloud name)
- `@react-native-firebase` is a native module, so **Expo Go will not work** — use a development build (`expo-dev-client` is already installed)


## Project structure

```
src/
  app/        Expo Router screens: (auth), (tabs), (admin)
  admin/      Admin order components, hooks and services
  components/ Shared UI
  hooks/      Screen hooks
  services/   Firestore access (menu, orders, profile)
  store/      Zustand stores (auth, items)
  lib/        Cloudinary helper, seed helper
```
