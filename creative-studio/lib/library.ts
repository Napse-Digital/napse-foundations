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

export type AssetRecord = {
  id: string;
  title: string;
  prompt: string;
  family: AssetFamily;
  createdAt: string;
  blob: Blob;
};

const DB_NAME = "napse-creative-studio";
const STORE_NAME = "assets";
const DB_VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Não foi possível abrir a biblioteca local."));
  });
}

export async function listAssets(): Promise<AssetRecord[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => {
      db.close();
      resolve((request.result as AssetRecord[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    };
    request.onerror = () => {
      db.close();
      reject(request.error ?? new Error("Não foi possível ler a biblioteca."));
    };
  });
}

export async function saveAsset(asset: AssetRecord): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).put(asset);
    request.onsuccess = () => { db.close(); resolve(); };
    request.onerror = () => { db.close(); reject(request.error ?? new Error("Não foi possível salvar o ativo.")); };
  });
}

export async function removeAsset(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).delete(id);
    request.onsuccess = () => { db.close(); resolve(); };
    request.onerror = () => { db.close(); reject(request.error ?? new Error("Não foi possível remover o ativo.")); };
  });
}
