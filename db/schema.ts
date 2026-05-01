import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { defineRelations } from 'drizzle-orm';

export const patients = sqliteTable('patients', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  date_of_birth: text('date_of_birth'),
  email: text('email'),
});

export const labResults = sqliteTable('lab_results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  patient_id: integer('patient_id').notNull(),
  document: text('document').notNull(),
});

export const resultsRelations = defineRelations({ patients, labResults }, (r) => ({
  patients: {
    labResults: r.many.labResults(),
  },
  labResults: {
    patient: r.one.patients({
      from: r.labResults.patient_id,
      to: r.patients.id,
    }),
  },
}));
