export interface LabDocument {
  severity: number;
  test: string;
  results: Record<string, number>,
  collected_at: string;
}

export interface LabResultDoc {
  patient_id: number;
  document: LabDocument;
}

export interface PatientDoc {
  name: string;
  date_of_birth: string;
  email: string;
}

export const patientDocs: PatientDoc[] = [
  { name: 'Alice Smith', date_of_birth: '1990-04-15', email: 'alice@example.com' },
  { name: 'Bob Jones', date_of_birth: '1985-11-02', email: 'bob@example.com' },
  { name: 'Carol White', date_of_birth: '2000-07-30', email: 'carol@example.com' },
]

export const labResultDocs: LabResultDoc[] = [
  {
    patient_id: 1,
    document: {
      severity: 0,
      test: 'CBC',
      results: { wbc: 6.2, rbc: 4.8, hemoglobin: 14.1 },
      collected_at: '2026-04-10'
    },
  },
  {
    patient_id: 1,
    document: {
      severity: 3,
      test: 'Lipid Panel',
      results: { total_cholesterol: 300, hdl: 58, ldl: 110 },
      collected_at: '2026-04-09'
    },
  },
  {
    patient_id: 2,
    document: {
      severity: 1,
      test: 'CBC',
      results: { wbc: 7.1, rbc: 5.0, hemoglobin: 15.3 },
      collected_at: '2026-03-22'
    },
  },
];
