const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(
  'mongodb+srv://divyasagar434_db:1234@cluster0.0eo6riy.mongodb.net/tasks?retryWrites=true&w=majority'
)
.then(() => {
  console.log(" MongoDB Connected");
})
.catch((err) => {
  console.log(" MongoDB Error:", err);
});
mongoose.connection.on('error', err => {
  console.log("DB connection error:", err);
});

// Root route (FIX)
app.get('/', (req, res) => {
  res.send('Task Service is running');
});

const Task = mongoose.model('Task', {
  title: String,
  status: String
});

// Create Task
app.post('/task', async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.send("Task Created");
});

// Get Tasks
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Update Task
app.put('/task/:id', async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.send("Task Updated");
});

// Delete Task
app.delete('/task/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Task Deleted");
});

app.listen(3002, () => {
  console.log("Task Service running on http://localhost:3002");
});