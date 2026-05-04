const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://mongo:27017/users')
.then(() => console.log(" MongoDB Connected"))
.catch(err => console.log("DB Error:", err));

// Root route (FIX)
app.get('/', (req, res) => {
  res.send('User Service is running ');
});


const User = mongoose.model('User', {
  username: String,
  password: String
});

app.post('/register', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send("User Registered");
  } catch (err) {
    res.send("Error registering user");
  }
});

app.post('/login', async (req, res) => {
  try {
    const user = await User.findOne(req.body);
    if (user) res.send("Login Success");
    else res.send("Invalid Credentials");
  } catch (err) {
    res.send("Error logging in");
  }
});

app.listen(3001, () => {
  console.log("User Service running on http://localhost:3001");
});