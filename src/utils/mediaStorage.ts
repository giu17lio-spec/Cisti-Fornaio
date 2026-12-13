import type {
  CharacterId,
  ScriptScene,
  StagePhotoRecord,
  TeamCredit,
} from '../types/theater';

const DB_NAME = 'cisti_fornaio_media_db';
const DB_VERSION = 1;
const PUPPET_STORE = 'puppet_photos';
const VIDEO_STORE = 'stage_video';
const STAGE_PHOTOS_STORE = 'stage_photos';

const LS_KEYS = {
  script: 'cisti_script_scenes_v1',
  credits: 'cisti_team_credits_v1',
  puppetNotes: 'cisti_puppet_notes_v1',
  exhibitionMode: 'cisti_exhibition_mode_v1',
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB non disponibile'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PUPPET_STORE)) {
        db.createObjectStore(PUPPET_STORE);
      }
      if (!db.objectStoreNames.contains(VIDEO_STORE)) {
        db.createObjectStore(VIDEO_STORE);
      }
      if (!db.objectStoreNames.contains(STAGE_PHOTOS_STORE)) {
        db.createObjectStore(STAGE_PHOTOS_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function savePuppetPhoto(
  characterId: CharacterId,
  blob: Blob
): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PUPPET_STORE, 'readwrite');
    tx.objectStore(PUPPET_STORE).put(blob, characterId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadAllPuppetPhotos(): Promise<
  Partial<Record<CharacterId, Blob>>
> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PUPPET_STORE, 'readonly');
    const store = tx.objectStore(PUPPET_STORE);
    const result: Partial<Record<CharacterId, Blob>> = {};
    const request = store.openCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor) {
        result[cursor.key as CharacterId] = cursor.value as Blob;
        cursor.continue();
      } else {
        resolve(result);
      }
    };
    request.onerror = () => reject(request.error);
  });
}

export async function deletePuppetPhoto(characterId: CharacterId): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PUPPET_STORE, 'readwrite');
    tx.objectStore(PUPPET_STORE).delete(characterId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveStageVideo(blob: Blob): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readwrite');
    tx.objectStore(VIDEO_STORE).put(blob, 'main_video');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadStageVideo(): Promise<Blob | null> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readonly');
    const request = tx.objectStore(VIDEO_STORE).get('main_video');
    request.onsuccess = () => resolve((request.result as Blob) || null);
    request.onerror = () => reject(request.error);
  });
}

export async function deleteStageVideo(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readwrite');
    tx.objectStore(VIDEO_STORE).delete('main_video');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function addStagePhoto(
  caption: string,
  blob: Blob
): Promise<StagePhotoRecord> {
  const db = await openDatabase();
  const record: StagePhotoRecord = {
    id: `photo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caption,
    blob,
    createdAt: Date.now(),
  };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STAGE_PHOTOS_STORE, 'readwrite');
    tx.objectStore(STAGE_PHOTOS_STORE).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadStagePhotos(): Promise<StagePhotoRecord[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STAGE_PHOTOS_STORE, 'readonly');
    const request = tx.objectStore(STAGE_PHOTOS_STORE).getAll();
    request.onsuccess = () => {
      const items = (request.result as StagePhotoRecord[]) || [];
      items.sort((a, b) => a.createdAt - b.createdAt);
      resolve(items);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function deleteStagePhoto(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STAGE_PHOTOS_STORE, 'readwrite');
    tx.objectStore(STAGE_PHOTOS_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function loadStoredScript(fallback: ScriptScene[]): ScriptScene[] {
  try {
    const raw = localStorage.getItem(LS_KEYS.script);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as ScriptScene[];
    return Array.isArray(parsed) && parsed.length === 8 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveStoredScript(scenes: ScriptScene[]): void {
  try {
    localStorage.setItem(LS_KEYS.script, JSON.stringify(scenes));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function clearStoredScript(): void {
  try {
    localStorage.removeItem(LS_KEYS.script);
  } catch {
    // ignore
  }
}

export function loadStoredCredits(fallback: TeamCredit[]): TeamCredit[] {
  try {
    const raw = localStorage.getItem(LS_KEYS.credits);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as TeamCredit[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveStoredCredits(credits: TeamCredit[]): void {
  try {
    localStorage.setItem(LS_KEYS.credits, JSON.stringify(credits));
  } catch {
    // ignore
  }
}

export function loadStoredPuppetNotes(): Partial<Record<CharacterId, string>> {
  try {
    const raw = localStorage.getItem(LS_KEYS.puppetNotes);
    return raw ? (JSON.parse(raw) as Partial<Record<CharacterId, string>>) : {};
  } catch {
    return {};
  }
}

export function saveStoredPuppetNotes(
  notes: Partial<Record<CharacterId, string>>
): void {
  try {
    localStorage.setItem(LS_KEYS.puppetNotes, JSON.stringify(notes));
  } catch {
    // ignore
  }
}

export function loadExhibitionMode(): boolean {
  try {
    const raw = localStorage.getItem(LS_KEYS.exhibitionMode);
    return raw === 'true';
  } catch {
    return false;
  }
}

export function saveExhibitionMode(enabled: boolean): void {
  try {
    localStorage.setItem(LS_KEYS.exhibitionMode, enabled ? 'true' : 'false');
  } catch {
    // ignore
  }
}
