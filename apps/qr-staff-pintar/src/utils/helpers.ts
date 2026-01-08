export const getUserAgent = (): string => {
  if (typeof navigator !== 'undefined' && navigator?.userAgent) {
    return navigator?.userAgent;
  }
  return Math.random().toString(36).substring(2);
};
