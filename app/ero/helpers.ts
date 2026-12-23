export const CDN_BASE =
  "https://5w8kzwvunlkb6fmm.public.blob.vercel-storage.com";
export const EROTIGIF_BASE = "erotigif";
const IMAGES_URL = `${CDN_BASE}/${EROTIGIF_BASE}/erotigif.json`;

export const getEroticImageIds = async (
  revalidate: number,
): Promise<string[]> => {
  const res = await fetch(IMAGES_URL, { next: { revalidate } });
  if (!res.ok) throw new Error(`Failed to fetch ${IMAGES_URL}: ${res.status}`);
  const body = (await res.json()) as string[];
  return body.map((id) => id.replace(/\.mp4$/, ""));
};

export const getImageUrl = (id: string) =>
  `${CDN_BASE}/${EROTIGIF_BASE}/${id}.mp4`;
export const getImageThumbnailUrl = (id: string) =>
  `${CDN_BASE}/${EROTIGIF_BASE}/thumbs/${id}.jpg`;
