"use client";

export type AssetFamily =
  | "FIELD"
  | "SYSTEM"
  | "ENGINEERING"
  | "CAPABILITY"
  | "EVIDENCE"
  | "HUMAN"
  | "SIGNAL"
  | "BUILD";

export type AssetStatus = "review" | "approved" | "discarded";
export type AssetOrigin = "generated" | "reference";
export type AssetProvider = "offline-svg" | "cloudflare-flux" | "local-upload";

export type AssetRecord = {
  id: string;
  title: string;
  prompt: string;
  family: AssetFamily;
  createdAt: string;
  blob: Blob;
  campaignId?: string;
  campaignName?: string;
  seed?: number;
  status?: AssetStatus;
  origin?: AssetOrigin;
  provider?: AssetProvider;
  exportPresetId?: string;
  generationId?: string;
};

export type CampaignRecord = {
  id: string;
  name: string;
  objective: string;
  channel: string;
  audience: string;
  message: string;
  cta: string;
  concept: string;
  family: AssetFamily;
  presetId: string;
  updatedAt: string;
};

export type GenerationRecord = {
  id: string;
  campaignName: string;
  objective: string;
  family: AssetFamily;
  provider: "offline" | "remote";
  prompt: string;
  startedAt: string;
  finishedAt: string;
  requested: number;
  completed: number;
  remoteRequests: number;
  status: "success" | "partial" | "failed";
  seed?: number;
  error?: string;
};

const DB_NAME = "napse-creative-studio";
const STORE_ASSETS = "assets";
const STORE_CAMPAIGNS = "campaigns";
const STORE_GENERATIONS = "generations";
const DB_VERSION = 2;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_ASSETS)) {
        const store = db.createObjectStore(STORE_ASSETS, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
      }
      if (!db.objectStoreNames.contains(STORE_CAMPAIGNS)) {
        const store = db.createObjectStore(STORE_CAMPAIGNS, { keyPath: "id" });
        store.createIndex("updatedAt", "updatedAt");
      }
      if (!db.objectStoreNames.contains(STORE_GENERATIONS)) {
        const store = db.createObjectStore(STORE_GENERATIONS, { keyPath: "id" });
        store.createIndex("startedAt", "startedAt");
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Não foi possível abrir o armazenamento local."));
    request.onblocked = () => reject(new Error("Feche outras abas do Creative Studio para concluir a atualização do armazenamento."));
  });
}

async function writeRecord<T>(storeName: string, record: T): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    transaction.objectStore(storeName).put(record);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error ?? new Error("Não foi possível salvar o registro.")); };
    transaction.onabort = () => { db.close(); reject(transaction.error ?? new Error("A gravação foi cancelada.")); };
  });
}

async function readAll<T>(storeName: string): Promise<T[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readonly").objectStore(storeName).getAll();
    request.onsuccess = () => {
      db.close();
      resolve(request.result as T[]);
    };
    request.onerror = () => {
      db.close();
      reject(request.error ?? new Error("Não foi possível ler os registros locais."));
    };
  });
}

export async function listAssets(): Promise<AssetRecord[]> {
  const assets = await readAll<AssetRecord>(STORE_ASSETS);
  return assets.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveAsset(asset: AssetRecord): Promise<void> {
  return writeRecord(STORE_ASSETS, asset);
}

export async function updateAsset(asset: AssetRecord): Promise<void> {
  return writeRecord(STORE_ASSETS, asset);
}

export async function removeAsset(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_ASSETS, "readwrite");
    transaction.objectStore(STORE_ASSETS).delete(id);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error ?? new Error("Não foi possível remover o ativo.")); };
    transaction.onabort = () => { db.close(); reject(transaction.error ?? new Error("A remoção foi cancelada.")); };
  });
}

export async function listCampaigns(): Promise<CampaignRecord[]> {
  const campaigns = await readAll<CampaignRecord>(STORE_CAMPAIGNS);
  return campaigns.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function saveCampaign(campaign: CampaignRecord): Promise<void> {
  return writeRecord(STORE_CAMPAIGNS, campaign);
}

export async function listGenerations(): Promise<GenerationRecord[]> {
  const generations = await readAll<GenerationRecord>(STORE_GENERATIONS);
  return generations.sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export async function saveGeneration(generation: GenerationRecord): Promise<void> {
  return writeRecord(STORE_GENERATIONS, generation);
}
