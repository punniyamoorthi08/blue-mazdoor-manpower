const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

/* Connect MongoDB Atlas */

mongoose.connect(
"mongodb://127.0.0.1:27017/jobApplicationDB"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch((err) => console.log(err));

/* Create Schema */

const formSchema = new mongoose.Schema({
  fullName: String,
  gender: String,
  dob: String,
  education: [String],
  experience: String,
  jobCategory: [String],
  location: String,
  phone: String,
  email: String
});

/* Create Model */

const Form = mongoose.model("Form", formSchema);

/* POST API */

app.post("/submit-form", async (req, res) => {

  try {

    const formData = new Form(req.body);

    await formData.save();

    res.json({ message: "Data saved successfully" });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

/* GET API to check stored data */

app.get("/submissions", async (req, res) => {

  const data = await Form.find();

  res.json(data);

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});