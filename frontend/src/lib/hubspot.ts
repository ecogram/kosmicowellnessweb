declare global {
  interface Window {
    _hsq?: unknown[][];
  }
}

const hsq = (): unknown[][] => (window._hsq = window._hsq || []);

export const identifyInHubSpot = (email?: string | null): void => {
  if (!email) return;
  hsq().push(["identify", { email }]);
  hsq().push(["trackPageView"]);
};

export const trackHubSpotPageView = (path: string): void => {
  hsq().push(["setPath", path]);
  hsq().push(["trackPageView"]);
};
