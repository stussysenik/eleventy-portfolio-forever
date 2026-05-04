/**
 * Mux Video Helper
 * URL builder and playback utilities for Mux streaming
 */

export interface MuxOptions {
  playbackId: string;
  title?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  poster?: string;
  accentColor?: string;
  thumbnailTime?: number;
}

export function buildPosterUrl(
  playbackId: string,
  time: number = 0,
): string {
  return `https://image.mux.com/${playbackId}/thumbnail.webp?time=${time}`;
}

export function buildGifUrl(
  playbackId: string,
  start: number = 0,
  end: number = 5,
): string {
  return `https://image.mux.com/${playbackId}/animated.gif?start=${start}&end=${end}`;
}

export function buildStreamUrl(playbackId: string): string {
  return `https://stream.mux.com/${playbackId}.m3u8`;
}

export function getPlayerAttributes(options: MuxOptions): Record<string, string | undefined> {
  return {
    "stream-type": "on-demand",
    "playback-id": options.playbackId,
    "metadata-video-title": options.title || "",
    "accent-color": options.accentColor || "#000000",
    autoplay: options.autoplay ? "any" : undefined,
    muted: options.muted ? "" : undefined,
    loop: options.loop ? "" : undefined,
    poster: options.poster || buildPosterUrl(options.playbackId, options.thumbnailTime),
    "default-hidden-captions": "",
  };
}
