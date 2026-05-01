import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { patients, labResults, resultsRelations } from './schema';
import { labResultDocs, patientDocs } from './seed-data';

const sqlite = new Database(':memory:');

export const db = drizzle({
  client: sqlite,
  relations: resultsRelations,
});

db.run(`
  CREATE TABLE patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date_of_birth TEXT,
    email TEXT
  )
`);

db.run(`
  CREATE TABLE lab_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    document TEXT NOT NULL
  )
`);

db.insert(patients).values(patientDocs).run();

db.insert(labResults).values(
  labResultDocs.map(({ patient_id, document }) => ({
    patient_id,
    document: JSON.stringify(document)
  }))
).run();
