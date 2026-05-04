/**
 * Viewport Media Store — IntersectionObserver-based playback governance
 * Caps: 1 video, 3 GIFs, 1 embed active at a time
 * Ported from stussysenik/portfolio-forever (viewport-media.ts)
 */

export type MediaPlaybackType = "video" | "gif" | "embed";

interface RegisteredMedia {
  id: string;
  type: MediaPlaybackType;
  element: HTMLElement;
  intersectionRatio: number;
}

type Subscriber = () => void;

export function createViewportMediaStore() {
  const registeredMedia = new Map<string, RegisteredMedia>();
  const subscribers = new Set<Subscriber>();
  let observer: IntersectionObserver | null = null;

  let _activeVideoId: string | null = null;
  let _activeGifIds = new Set<string>();
  let _activeEmbedId: string | null = null;

  function notify() {
    subscribers.forEach((fn) => fn());
  }

  if (typeof window !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.mediaId;
          if (!id) continue;
          const media = registeredMedia.get(id);
          if (media) {
            media.intersectionRatio = entry.intersectionRatio;
          }
        }
        updatePlayback();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1.0] },
    );
  }

  function updatePlayback() {
    const all = Array.from(registeredMedia.values());

    const videos = all
      .filter((m) => m.type === "video")
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    const topVideo = videos[0];
    _activeVideoId =
      topVideo && topVideo.intersectionRatio > 0 ? topVideo.id : null;

    const gifs = all
      .filter((m) => m.type === "gif" && m.intersectionRatio > 0)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      .slice(0, 3);
    _activeGifIds = new Set(gifs.map((g) => g.id));

    const embeds = all
      .filter((m) => m.type === "embed")
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    const topEmbed = embeds[0];
    _activeEmbedId =
      topEmbed && topEmbed.intersectionRatio > 0.5 ? topEmbed.id : null;

    notify();
  }

  return {
    get activeVideoId() {
      return _activeVideoId;
    },
    get activeGifIds() {
      return _activeGifIds;
    },
    get activeEmbedId() {
      return _activeEmbedId;
    },
    subscribe(fn: Subscriber) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    register(element: HTMLElement, id: string, type: MediaPlaybackType) {
      element.dataset.mediaId = id;
      registeredMedia.set(id, { id, type, element, intersectionRatio: 0 });
      observer?.observe(element);
      return () => {
        observer?.unobserve(element);
        registeredMedia.delete(id);
        updatePlayback();
      };
    },
  };
}

export const viewportMediaStore = createViewportMediaStore();
