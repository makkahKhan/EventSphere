

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddEventSchedule = () => {
  const [expoList, setExpoList] = useState([]);
  const [expoId, setExpoId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [speaker, setSpeaker] = useState("");
  const [location, setLocation] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  
  const [errors, setErrors] = useState({});  // <-- for storing field-wise error messages

  const navigate = useNavigate();

  // Regex pattern allowing alphanumeric, spaces, commas, apostrophes, parentheses
  const textPattern = /^[a-zA-Z0-9\s,\'()]+$/;

  useEffect(() => {
    const fetchExpos = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/expos");
        setExpoList(res.data);
      } catch (err) {
        console.error("Error fetching expos:", err);
      }
    };
    fetchExpos();
  }, []);

  const validate = () => {
    const newErrors = {};

    // Expo selected?
    if (!expoId) {
      newErrors.expoId = "Please choose an expo.";
    }

    // Title required + pattern
    if (!title.trim()) {
      newErrors.title = "Event title is required.";
    } else if (!textPattern.test(title)) {
      newErrors.title = "Only letters, numbers, spaces, commas, apostrophes, parentheses allowed.";
    }

    // Description (optional? or required depending on your form)
    if (description && !textPattern.test(description)) {
      newErrors.description = "Invalid characters in description.";
    }

    // Speaker (optional / required)
    if (speaker && !textPattern.test(speaker)) {
      newErrors.speaker = "Invalid characters in speaker name.";
    }

    // Location (optional / required)
    if (location && !textPattern.test(location)) {
      newErrors.location = "Invalid characters in location.";
    }

    // StartTime and EndTime checks
    if (!startTime) {
      newErrors.startTime = "Start time is required.";
    }
    if (!endTime) {
      newErrors.endTime = "End time is required.";
    }
    if (startTime && endTime) {
      const st = new Date(`1970-01-01T${startTime}:00`);
      const et = new Date(`1970-01-01T${endTime}:00`);
      if (et <= st) {
        newErrors.endTime = "End time must be after start time.";
      }
    }

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleScheduleSubmission = async (e) => {
    e.preventDefault();

    if (!validate()) {
      // Do not proceed if validation fails
      return;
    }

    try {
      await axios.post("http://localhost:2000/api/schedules", {
        expo: expoId,
        title,
        description,
        speaker,
        location,
        startTime,
        endTime,
      });

      navigate("/dashboard/viewSchedule");

      // Reset form
      setExpoId("");
      setTitle("");
      setDescription("");
      setSpeaker("");
      setLocation("");
      setStartTime("");
      setEndTime("");
      setErrors({});
    } catch (error) {
      console.error("Error adding event schedule:", error);
      // You might want to show a generic error message state here
    }
  };

  return (
    <form onSubmit={handleScheduleSubmission} className="flex justify-center items-center mt-6">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-6 w-full max-w-xl">
        <legend className="fieldset-legend text-xl font-bold">Create Event Schedule</legend>

        {/* Expo Dropdown */}
        <label className="label text-lg font-semibold">Select Expo</label>
        <select
          value={expoId}
          onChange={(e) => setExpoId(e.target.value)}
          className={`select select-bordered w-full ${errors.expoId ? 'border-red-500' : ''}`}
        >
          <option value="">-- Choose Expo --</option>
          {expoList.map((expo) => (
            <option key={expo._id} value={expo._id}>
              {expo.title}
            </option>
          ))}
        </select>
        {errors.expoId && <p className="text-red-500 text-sm mt-1">{errors.expoId}</p>}

        {/* Event Title */}
        <label className="label text-lg font-semibold mt-4">Event Title</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.title ? 'border-red-500' : ''}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}

        {/* Description */}
        <label className="label text-lg font-semibold mt-4">Description</label>
        <textarea
          className={`textarea textarea-bordered w-full ${errors.description ? 'border-red-500' : ''}`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}

        {/* Speaker Name */}
        <label className="label text-lg font-semibold mt-4">Speaker Name</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.speaker ? 'border-red-500' : ''}`}
          value={speaker}
          onChange={(e) => setSpeaker(e.target.value)}
        />
        {errors.speaker && <p className="text-red-500 text-sm mt-1">{errors.speaker}</p>}

        {/* Location */}
        <label className="label text-lg font-semibold mt-4">Location</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.location ? 'border-red-500' : ''}`}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}

        {/* Start Time */}
        <label className="label text-lg font-semibold mt-4">Start Time</label>
        <input
          type="time"
          className={`input input-bordered w-full ${errors.startTime ? 'border-red-500' : ''}`}
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
        {errors.startTime && <p className="text-red-500 text-sm mt-1">{errors.startTime}</p>}

        {/* End Time */}
        <label className="label text-lg font-semibold mt-4">End Time</label>
        <input
          type="time"
          className={`input input-bordered w-full ${errors.endTime ? 'border-red-500' : ''}`}
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        {errors.endTime && <p className="text-red-500 text-sm mt-1">{errors.endTime}</p>}

        <button className="btn btn-neutral mt-6 w-full hover:bg-amber-500 hover:border-0 transition-all duration-400">
          Add Event Schedule
        </button>
      </fieldset>
    </form>
  );
};

export default AddEventSchedule;
