const express = require("express");
const connectDb = require("./config/Connection_db");
const User = require("./models/user"); // user model
const expoRoutes = require("./routes/expoRoute"); // expo routes
const  boothRoutes = require("./routes/boothRoute"); // booth routes
const ScheduleRoutes = require("./routes/scheduleRoute"); // schedule routes
const exhibitorRoutes = require("./routes/exhibitorRoute")
const multer = require("multer");
const cors = require("cors");
const bcrypt = require("bcrypt");
const path = require("path");
const messageRoutes = require("./routes/messageRoute");
const feedbackRoutes = require("./routes/FeedbackRoute");
// const exhibitorBoothRoutes = require("./routes/exhibitorBoothRoutes");
const attendeeRoutes = require("./routes/attendeeRoutes");
const userScheduleRoutess = require("./routes/userScheduleRoutes");




connectDb();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//   routes Api's
app.use('/api/expos', expoRoutes);
app.use('/api/booths', boothRoutes);
app.use('/api/schedules', ScheduleRoutes);
app.use("/api/exhibitors", exhibitorRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/attendees", attendeeRoutes);
app.use("/api/UserSchedules", userScheduleRoutess);

// app.use("/api/exhibitor/booths", exhibitorBoothRoutes);


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// REGISTER API
app.post("/register", upload.single('logoImg'), async (req, res) => {
  try {
    const { role, name, email, password, contactNumber, description, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      role,
      name,
      email,
      password: hashPassword,
      contactNumber,
      logo: req.file ? req.file.filename : "",
      description,
      address
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        role: user.role,
        name: user.name,
        email: user.email,
        contactNumber: user.contactNumber,
        logo: user.logo
      }
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Error registering user", error: err.message });
  }
});




// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const registeredUser = await User.findOne({ email });

    if (registeredUser) {
      const isMatch = await bcrypt.compare(password, registeredUser.password);
      if (isMatch) {
        return res.status(200).send({ 
          message: "Logged in successfully", 
          user: registeredUser 
        });
      } else {
        return res.status(400).send({ message: "Incorrect Credentials" });
      }
    } else {
      return res.status(404).send({ message: "User does not exist" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error logging in" });
  }
});

// Get all registered exhibitors
app.get("/exhibitors", async (req, res) => {
  try {
    const exhibitors = await User.find({ role: "exhibitor" })
      .select("name email contactNumber logo description address");

    if (!exhibitors.length) {
      return res.status(404).json({ message: "No exhibitors found" });
    }

    res.status(200).json({ status: true, exhibitors });
  } catch (err) {
    console.error("Error fetching exhibitors:", err);
    res.status(500).json({ message: "Error fetching exhibitors", error: err.message });
  }
});


app.get("/user/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err.message });
  }
});

// UPDATE PROFILE
app.put("/updateProfile/:id", upload.single("logo"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, contactNumber, description, address } = req.body;

    // Only update logo if a file is uploaded
    let updateData = { name, contactNumber, description, address };
    if (req.file) updateData.logo = req.file.filename;


    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Error updating profile", error: err.message });
  }
});


// GET users by role
app.get("/api/users", async (req, res) => {
  try {
    const role = req.query.role; // "admin", "exhibitor", "attendee" or undefined
    let filter = {};
    if (role && role !== "all") filter.role = role;

    const users = await User.find(filter).select("name email role logo");
    res.status(200).json({ status: true, users });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

// Only Exhibitor count
app.get("/api/users/count", async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "exhibitor" });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching exhibitor count", error: err.message });
  }
});



// Server listening
app.listen(2000, () => {
  console.log("Server Started on port 2000");
});
