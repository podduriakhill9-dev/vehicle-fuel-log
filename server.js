import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const fuelSchema = new mongoose.Schema({
  odometer: Number,
  fuel: Number,
  mileage: Number,
});

const Fuel = mongoose.model("Fuel", fuelSchema);

app.post("/add", async (req, res) => {

  const { odometer, fuel } = req.body;

  const lastRecord = await Fuel.findOne().sort({ _id: -1 });

  let mileage = 0;

  if (lastRecord) {
    const distance = odometer - lastRecord.odometer;
    mileage = distance / fuel;
  }

  const newEntry = new Fuel({
    odometer,
    fuel,
    mileage,
  });

  await newEntry.save();

  res.json(newEntry);
});

app.get("/logs", async (req, res) => {
  const logs = await Fuel.find();
  res.json(logs);
});

app.listen(5000, () => {
  console.log("Server Running");
});