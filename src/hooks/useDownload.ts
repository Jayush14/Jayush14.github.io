import { useCallback } from 'react';

/**
 * Hook to download a file with proper handling
 * Uses fetch + blob to force download with correct filename
 * Works reliably on GitHub Pages and other static hosts
 */
export function useDownload() {
  const downloadFile = useCallback(async (url: string, filename: string) => {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/pdf,application/octet-stream,*/*',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();

      // Cleanup
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      }, 100);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab
      window.open(url, '_blank');
    }
  }, []);

  const openFile = useCallback((url: string) => {
    // Use absolute URL to prevent React Router interception
    const absoluteUrl = new URL(url, window.location.origin).href;
    window.open(absoluteUrl, '_blank', 'noopener,noreferrer');
  }, []);

  return { downloadFile, openFile };
}