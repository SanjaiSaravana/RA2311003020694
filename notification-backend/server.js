const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const sampleData = [
  {"id": "1", "type": "Event", "message": "Tech Talk by Google Engineer", "timestamp": "2023-10-01T10:00:00Z"},
  {"id": "2", "type": "Placement", "message": "Google Interview Scheduled", "timestamp": "2023-10-01T09:00:00Z"},
  {"id": "3", "type": "Result", "message": "Math 101 Midterm Grades Posted", "timestamp": "2023-10-01T11:00:00Z"},
  {"id": "4", "type": "Event", "message": "Annual Hackathon Starts Soon", "timestamp": "2023-10-02T10:00:00Z"},
  {"id": "5", "type": "Placement", "message": "Amazon Online Assessment Link", "timestamp": "2023-10-02T09:00:00Z"},
  {"id": "6", "type": "Result", "message": "Physics Final Exam Results", "timestamp": "2023-09-30T10:00:00Z"},
  {"id": "7", "type": "Placement", "message": "Microsoft Offer Letter Generated", "timestamp": "2023-10-03T10:00:00Z"},
  {"id": "8", "type": "Event", "message": "Alumni Networking Meetup", "timestamp": "2023-10-03T11:00:00Z"},
  {"id": "9", "type": "Result", "message": "CS101 Assignment 1 Scores", "timestamp": "2023-10-04T10:00:00Z"},
  {"id": "10", "type": "Placement", "message": "Meta Initial Screening Call", "timestamp": "2023-10-04T09:00:00Z"},
  {"id": "11", "type": "Event", "message": "Robotics Club Weekly Meeting", "timestamp": "2023-10-05T10:00:00Z"},
  {"id": "12", "type": "Result", "message": "Chemistry Pop Quiz Grades", "timestamp": "2023-10-05T11:00:00Z"},
  {"id": "13", "type": "Event", "message": "Library Orientation Session", "timestamp": "2023-10-06T10:00:00Z"},
  {"id": "14", "type": "Placement", "message": "Netflix Resume Shortlisting", "timestamp": "2023-10-06T09:00:00Z"},
  {"id": "15", "type": "Result", "message": "Biology Lab Report Marks", "timestamp": "2023-10-06T11:00:00Z"},
];

app.get('/api/notifications', (req, res) => {
  // Simulate network delay to demonstrate loading states
  setTimeout(() => {
    res.json(sampleData);
  }, 500);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
