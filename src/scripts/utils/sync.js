import { addStory } from '../data/api';
import { deletePendingStory, getPendingStories, saveStory } from '../data/db';

let syncing = false;

export async function queueStoryForSync({ description, photo, lat, lon }) {
  const { queueStory } = await import('../data/db');
  await queueStory({ description, photo, lat, lon, createdAt: new Date().toISOString() });
}

export async function syncPendingStories() {
  if (syncing || !navigator.onLine) return 0;
  syncing = true;
  let synced = 0;

  try {
    const pending = await getPendingStories();
    for (const item of pending) {
      try {
        const result = await addStory({
          description: item.description,
          photo: item.photo,
          lat: item.lat,
          lon: item.lon,
        });
        if (!result.error) {
          synced += 1;
          await deletePendingStory(item.id);
          const created = result.story;
          if (created) {
            await saveStory({
              id: created.id,
              name: created.name,
              description: created.description,
              photoUrl: `https://story-api.dicoding.dev/images/stories/${created.photoUrl}`,
              lat: created.lat,
              lon: created.lon,
              createdAt: created.createdAt,
              syncedAt: new Date().toISOString(),
            });
          }
        }
      } catch {
        // Biarkan di antrean, dicoba lagi saat online berikutnya.
      }
    }
  } finally {
    syncing = false;
  }

  return synced;
}
