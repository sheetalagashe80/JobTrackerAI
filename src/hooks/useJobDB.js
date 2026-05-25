import { openDB } from 'idb';

const DB_NAME = 'JobTrackerDB';
const DB_VERSION = 1;
const STORE_NAME = 'jobs';

async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: false,
        });
        store.createIndex('status', 'status', { unique: false });
        store.createIndex('company', 'company', { unique: false });
        store.createIndex('dateApplied', 'dateApplied', { unique: false });
      }
    },
  });
}

export async function getAllJobs() {
  const db = await getDB();
  return db.getAll(STORE_NAME);
}

export async function addJob(job) {
  const db = await getDB();
  const newJob = {
    ...job,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await db.add(STORE_NAME, newJob);
  return newJob;
}

export async function updateJob(job) {
  const db = await getDB();
  await db.put(STORE_NAME, job);
  return job;
}

export async function deleteJob(id) {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}
