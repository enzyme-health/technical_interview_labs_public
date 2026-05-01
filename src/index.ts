import express from 'express';
import { db } from '@db/db';

const app = express();
const PORT = 3000;

app.get('/patients/:id', async (req, res) => {
  const patient = await db.query.patients.findFirst({
    where: { id: Number(req.params.id) },
    with: { labResults: true },
  });
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
