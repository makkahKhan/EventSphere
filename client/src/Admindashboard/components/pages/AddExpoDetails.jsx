

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddExpoDetails = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [theme, setTheme] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const textPattern = /^[a-zA-Z0-9\s,'()]+$/;
  

  const validateForm = () => {
    const newErrors = {};

    if (!title || !textPattern.test(title)) {
      newErrors.title = 'Invalid title. Only letters, numbers, spaces, and specific punctuation are allowed.';
    }
    if (!description || !textPattern.test(description)) {
      newErrors.description = 'Invalid description. Only letters, numbers, spaces, and specific punctuation are allowed.';
    }
    if (!theme || !textPattern.test(theme)) {
      newErrors.theme = 'Invalid theme. Only letters, numbers, spaces, and specific punctuation are allowed.';
    }
    if (!location || !textPattern.test(location)) {
      newErrors.location = 'Invalid location. Only letters, numbers, spaces, and specific punctuation are allowed.';
    }
    if (!startDate) {
      newErrors.startDate = 'Start date is required.';
    }
    if (!endDate) {
      newErrors.endDate = 'End date is required.';
    } else if (new Date(endDate) < new Date(startDate)) {
      newErrors.endDate = 'End date cannot be before the start date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleExpoSubmission = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const organizerId = localStorage.getItem('userId');
      const role = localStorage.getItem('role');

      if (role !== 'organizer') {
        alert('Only organizers can create expos!');
        return;
      }

      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('theme', theme);
      formData.append('location', location);
      formData.append('startDate', startDate);
      formData.append('endDate', endDate);
      formData.append('organizer', organizerId);
      if (imageFile) {
        formData.append('img', imageFile);
      }

      const response = await axios.post('http://localhost:2000/api/expos', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      console.log('Expo created:', response.data);
      navigate('/dashboard/viewExpoDetails');

      // Reset form
      setTitle('');
      setDescription('');
      setTheme('');
      setLocation('');
      setStartDate('');
      setEndDate('');
      setImageFile(null);
      setErrors({});
    } catch (error) {
      console.error('Error adding expo details:', error);
      alert('Failed to create expo. Please try again.');
    }
  };

  return (
    <form onSubmit={handleExpoSubmission} className="flex justify-center items-center mt-10" encType="multipart/form-data">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-6 w-full max-w-xl">
        <legend className="fieldset-legend text-lg">Event Details</legend>

        <label className="label text-lg">Expo Title</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.title ? 'border-red-500' : ''}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

        <label className="label text-lg">Start Date</label>
        <input
          type="date"
          className={`input input-bordered w-full ${errors.startDate ? 'border-red-500' : ''}`}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate}</p>}

        <label className="label text-lg">End Date</label>
        <input
          type="date"
          className={`input input-bordered w-full ${errors.endDate ? 'border-red-500' : ''}`}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        {errors.endDate && <p className="text-red-500 text-sm">{errors.endDate}</p>}

        <label className="label text-lg">Location</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.location ? 'border-red-500' : ''}`}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}

        <label className="label text-lg">Description</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.description ? 'border-red-500' : ''}`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}

        <label className="label text-lg">Theme</label>
        <input
          type="text"
          className={`input input-bordered w-full ${errors.theme ? 'border-red-500' : ''}`}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        />
        {errors.theme && <p className="text-red-500 text-sm">{errors.theme}</p>}

        <label className="label text-lg">Expo Image</label>
        <input
          type="file"
          className="input input-bordered w-full"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        <button
          type="submit"
          className="btn btn-neutral mt-4 hover:bg-amber-500 hover:border-0 transition-all duration-400"
        >
          Add Expo
        </button>
      </fieldset>
    </form>
  );
};

export default AddExpoDetails;
