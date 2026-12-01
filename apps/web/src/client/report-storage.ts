import { reportSchema, type Report } from '@a11y-lens/core';
import { openDB, type IDBPDatabase } from 'idb';

const databaseName = 'a11y-lens';
const storeName = 'reports';
const maximumReports = 30;

export type ReportSummary = Readonly<{
  id: string;
  title: string;
  url: string;
  scannedAt: string;
  score: number;
  issueCount: number;
}>;

const openDatabase = (): Promise<IDBPDatabase> =>
  openDB(databaseName, 2, {
    upgrade: (database) => {
      if (database.objectStoreNames.contains(storeName)) database.deleteObjectStore(storeName);
      database
        .createObjectStore(storeName, { keyPath: 'id' })
        .createIndex('scannedAt', 'scannedAt');
    },
  });

const withDatabase = async <Result>(
  action: (database: IDBPDatabase) => Promise<Result>,
): Promise<Result> => {
  const database = await openDatabase();
  try {
    return await action(database);
  } finally {
    database.close();
  }
};

const parse = (value: unknown): Report | undefined => {
  const parsed = reportSchema.safeParse(value);
  return parsed.success ? parsed.data : undefined;
};

export const saveReport = (report: Report): Promise<void> =>
  withDatabase(async (database) => {
    await database.put(storeName, report);
    const keys = await database.getAllKeysFromIndex(storeName, 'scannedAt');
    const excess = keys.slice(0, Math.max(0, keys.length - maximumReports));
    await Promise.all(excess.map((key) => database.delete(storeName, key)));
  });

export const loadReport = (id: string): Promise<Report | null> =>
  withDatabase(async (database) => parse(await database.get(storeName, id)) ?? null);

export const listReports = (): Promise<ReportSummary[]> =>
  withDatabase(async (database) => {
    const values: unknown[] = await database.getAllFromIndex(storeName, 'scannedAt');
    return values
      .map(parse)
      .filter((report) => report !== undefined)
      .map((report) => ({
        id: report.id,
        title: report.title,
        url: report.url,
        scannedAt: report.scannedAt,
        score: report.score.value,
        issueCount: report.issues.length,
      }))
      .reverse();
  });

export const removeReport = (id: string): Promise<void> =>
  withDatabase((database) => database.delete(storeName, id));
