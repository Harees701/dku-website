// ---------------------------------------------------------------------------
// YouTube Data API v3 connector. Walks the channel's "uploads" playlist and
// returns every video/Short with title, description, tags and thumbnail.
// Auth: a YOUTUBE_API_KEY and the DKU YOUTUBE_CHANNEL_ID (UC…).
// ---------------------------------------------------------------------------

import type { StagingAsset } from "../types";
import { env } from "../config";

const API = "https://www.googleapis.com/youtube/v3";

async function uploadsPlaylistId(): Promise<string | null> {
  const url = `${API}/channels?part=contentDetails&id=${env.YOUTUBE_CHANNEL_ID}&key=${env.YOUTUBE_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`YouTube channels failed: ${res.status}`);
  const json = (await res.json()) as {
    items?: { contentDetails: { relatedPlaylists: { uploads: string } } }[];
  };
  return json.items?.[0]?.contentDetails.relatedPlaylists.uploads ?? null;
}

export async function ingestYouTube(): Promise<StagingAsset[]> {
  if (!env.YOUTUBE_API_KEY || !env.YOUTUBE_CHANNEL_ID) {
    console.warn("[youtube] no API key / channel id — skipping");
    return [];
  }
  const uploads = await uploadsPlaylistId();
  if (!uploads) return [];

  const assets: StagingAsset[] = [];
  let pageToken = "";
  do {
    const url =
      `${API}/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${uploads}` +
      `&key=${env.YOUTUBE_API_KEY}${pageToken ? `&pageToken=${pageToken}` : ""}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`YouTube playlistItems failed: ${res.status}`);
    const json = (await res.json()) as {
      nextPageToken?: string;
      items: {
        snippet: {
          title: string;
          description: string;
          thumbnails: Record<string, { url: string }>;
          tags?: string[];
        };
        contentDetails: { videoId: string; videoPublishedAt?: string };
      }[];
    };

    for (const it of json.items) {
      const vid = it.contentDetails.videoId;
      const t = it.snippet.thumbnails;
      assets.push({
        id: `youtube:${vid}`,
        source: "youtube",
        sourceId: vid,
        mediaType: "video",
        url: `https://www.youtube.com/watch?v=${vid}`,
        thumbnailUrl: (t.maxres ?? t.high ?? t.medium ?? t.default)?.url,
        title: it.snippet.title,
        description: it.snippet.description,
        hashtags: it.snippet.tags,
        createdAt: it.contentDetails.videoPublishedAt,
      });
    }
    pageToken = json.nextPageToken ?? "";
  } while (pageToken);

  console.log(`[youtube] ${assets.length} videos`);
  return assets;
}
