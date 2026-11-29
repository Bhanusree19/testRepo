import { Platform } from 'react-native';

export const colors = {
  white: '#ffffff',
  black: '#000000',
  field: '#e5f4fe',
  primary: '#1e90ff',
};

// Keep the design's family first, while allowing the platform system face to
// provide the closest available SF Pro metrics on web and Android.
export const fontFamily = Platform.select({
  ios: 'SF Pro',
  default: 'SF Pro, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
});
