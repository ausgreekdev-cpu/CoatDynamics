import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.painter.saas',
  appName: 'CoatDynamics',
  webDir: '../web/dist',
  server: {
    androidScheme: 'https',
    allowNavigation: ['https://coatdynamics.example.com'],
  },
  ios: {
    contentInset: 'automatic',
    backgroundColor: '#ffffff',
    allowsLinkPreview: false,
    scrollEnabled: false,
    scheme: 'https',
    hostname: 'coatdynamics.example.com',
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    appendUserAgent: 'CoatDynamics/1.0.0',
    backgroundColor: '#ffffff',
    enableRemoteSymbols: true,
    overrideUserAgent: 'CoatDynamics/1.0.0 (Android)',
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      spinnerColor: '#1e40af',
      androidSpinnerStyle: 'large',
    },
    StatusBar: {
      backgroundColor: '#ffffff',
      style: 'DARK',
    },
    Keyboard: {
      resize: 'body',
      style: 'DARK',
    },
    Geolocation: {
      iosAuthUsageDescription: 'CoatDynamics needs your location to track travel time and mileage for painting jobs.',
      androidAuthUsageDescription: 'CoatDynamics needs your location to track travel time and mileage for painting jobs.',
    },
    Camera: {
      iosCameraUsageDescription: 'CoatDynamics needs camera access to scan paint tins, capture job photos, and sign documents.',
      androidCameraUsageDescription: 'CoatDynamics needs camera access to scan paint tins, capture job photos, and sign documents.',
    },
    BarcodeScanner: {
      iosCameraUsageDescription: 'CoatDynamics needs camera access to scan barcodes on paint tins and consumables.',
    },
    LocalNotifications: {
      ios: { allow: true },
      android: {
        allow: true,
        iconColor: '#1e40af',
      },
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: 'YOUR_GOOGLE_WEB_CLIENT_ID',
      forceCodeForRefreshToken: true,
    },
  },
};

export default config;
