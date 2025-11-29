/**
 * Feature Flags Configuration
 *
 * Toggle features on/off easily by changing these boolean values.
 * When a feature is disabled, it will show a static/placeholder version.
 */

export const featureFlags = {
  /**
   * Interactive Map Feature
   * - true: Shows interactive Leaflet map with markers and zoom
   * - false: Shows static map image/placeholder
   */
  interactiveMap: true,

  /**
   * Add more feature flags here as needed
   * Example:
   * searchFunctionality: true,
   * bookingSystem: false,
   * userAuthentication: false,
   */
} as const;

/**
 * Helper function to check if a feature is enabled
 */
export function isFeatureEnabled(feature: keyof typeof featureFlags): boolean {
  return featureFlags[feature];
}
