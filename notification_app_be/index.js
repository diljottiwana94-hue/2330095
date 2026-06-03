const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const notifications = [
  { id: 1, type: 'Placement', title: 'Google Interview Invitation', description: 'Congratulations! You have been shortlisted for the Google interview.', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString() },
  { id: 2, type: 'Result', title: 'Semester 5 Results Declared', description: 'Your Semester 5 results are now available on the portal.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
  { id: 3, type: 'Event', title: 'Annual Cultural Fest', description: 'Join us for the annual cultural fest next week.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: 4, type: 'Placement', title: 'Amazon Pre-Placement Talk', description: 'Amazon is conducting a pre-placement talk in the auditorium.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: 5, type: 'Result', title: 'Backlog Exam Schedule', description: 'The schedule for backlog exams has been released.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString() },
];

app.get('/api/notifications', (req, res) => {
  res.json(notifications);
});

app.listen(PORT, () => {
  console.log(`Mock Backend running on http://localhost:${PORT}`);
});
