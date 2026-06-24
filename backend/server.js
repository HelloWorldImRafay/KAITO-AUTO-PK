import express from 'express'
import User from './models/User.js'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()

app.use(cors({origin: 'http://localhost:5173'}));

app.use(bodyParser.json());

mongoose.connect('mongodb+srv://abdulraffay22005_db_user:7AYImHtgyUeOesJ8@cluster0.yfewwio.mongodb.net/Kaito')

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
      const newUser = new User({ username, email, password });
      await newUser.save();
      res.status(201).send("User registered successfully");
  } catch (error) {
    console.log(error);
      res.status(500).send("Error registering user");
  }
});


import vehicleRoutes from './routes/vehicles.js';

app.use(express.json());


app.use('/api/vehicles', vehicleRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})