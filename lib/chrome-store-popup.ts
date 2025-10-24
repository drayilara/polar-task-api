/**
 * Opens Chrome Web Store in a centered popup window and tracks when it closes
 * @param storeUrl - The Chrome Web Store URL
 * @param onPopupClosed - Callback triggered after popup closes (with delay)
 * @returns Cleanup function to stop polling
 */
export function openChromeStorePopup(
  storeUrl: string,
  onPopupClosed: () => void
): () => void {
  // Popup dimensions - wider to show full Chrome Web Store listing with install button
  const width = 1280;
  const height = 800;

  // Calculate centered position
  const left = (window.screen.width / 2) - (width / 2);
  const top = (window.screen.height / 2) - (height / 2);

  // Popup features
  const features = [
    `width=${width}`,
    `height=${height}`,
    `left=${left}`,
    `top=${top}`,
    'toolbar=no',
    'location=no',
    'status=no',
    'menubar=no',
    'scrollbars=yes',
    'resizable=yes',
  ].join(',');

  // Open popup
  const popup = window.open(storeUrl, 'ChromeStorePopup', features);

  // Handle popup blocker
  if (!popup) {
    console.warn('Popup was blocked. Falling back to new tab.');
    window.open(storeUrl, '_blank', 'noopener,noreferrer');
    return () => {}; // No cleanup needed
  }

  // Focus the popup
  popup.focus();

  // Track when popup opened
  const openTime = Date.now();

  // Poll to check if popup is closed
  const pollInterval = setInterval(() => {
    if (popup.closed) {
      clearInterval(pollInterval);

      // Calculate how long popup was open
      const timeOpen = Date.now() - openTime;

      console.log(`Popup was open for ${timeOpen}ms`);

      // Wait 3 seconds after popup closes before showing modal
      // This gives the extension time to install and open Gmail
      setTimeout(() => {
        onPopupClosed();
      }, 3000);
    }
  }, 500);

  // Cleanup function
  return () => {
    clearInterval(pollInterval);
    if (popup && !popup.closed) {
      popup.close();
    }
  };
}
