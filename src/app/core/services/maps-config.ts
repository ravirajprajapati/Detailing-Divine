import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BUSINESS_INFO } from '../config/business-info';

interface MapsConfigResponse {
  configured: boolean;
  apiKey: string;
}

@Injectable({
  providedIn: 'root',
})
export class MapsConfig {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly loaded = signal(false);
  readonly apiKey = signal('');
  readonly loading = signal(false);

  async ensureLoaded(): Promise<string> {
    if (!isPlatformBrowser(this.platformId)) {
      return '';
    }
    if (this.loaded()) {
      return this.apiKey();
    }

    this.loading.set(true);
    try {
      const response = await fetch('/api/maps-config');
      if (!response.ok) {
        this.loaded.set(true);
        return '';
      }
      const data = (await response.json()) as Partial<MapsConfigResponse>;
      const key = typeof data.apiKey === 'string' ? data.apiKey.trim() : '';
      this.apiKey.set(key);
      this.loaded.set(true);
      return key;
    } catch {
      this.loaded.set(true);
      return '';
    } finally {
      this.loading.set(false);
    }
  }

  buildEmbedUrl(apiKey: string): string {
    const query = encodeURIComponent(BUSINESS_INFO.mapsPlaceQuery);
    if (apiKey.trim().length > 0) {
      return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey.trim())}&q=${query}&zoom=17`;
    }
    return BUSINESS_INFO.mapsFallbackEmbedUrl;
  }
}
