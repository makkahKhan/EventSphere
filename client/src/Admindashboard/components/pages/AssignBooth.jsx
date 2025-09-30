

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AssignBooth = () => {
  const [expoList, setExpoList] = useState([]);
  const [userList, setUserList] = useState([]);
  const [expoId, setExpoId] = useState('');
  const [boothNumber, setBoothNumber] = useState('');
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('');
  const [exhibitor, setExhibitor] = useState('');
  const [status, setStatus] = useState('available');
  
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  // Regex patterns
  const textPattern = /^[a-zA-Z0-9-*\s,'()-]+$/;  
  // Booth number might be number or alphanumeric
  const boothNumberPattern = /^[A-Za-z0-9\-]+$/;  

  useEffect(() => {
    const fetchExpos = async () => {
      try {
        const res = await axios.get('http://localhost:2000/api/expos');
        setExpoList(res.data);
      } catch (err) {
        console.error('Error fetching expos:', err);
      }
    };
    fetchExpos();
  }, []);

  useEffect(() => {
    if (!expoId) {
      setUserList([]);
      return;
    }
    const fetchApprovedExhibitors = async () => {
      try {
        const response = await axios.get(
          `http://localhost:2000/api/exhibitors/approved/${expoId}`
        );
        setUserList(response.data);
      } catch (err) {
        console.error('Error fetching approved exhibitors:', err);
      }
    };
    fetchApprovedExhibitors();
  }, [expoId]);

  const validate = () => {
    const newErrors = {};

    // Expo must be selected
    if (!expoId) {
      newErrors.expoId = 'Please select an Expo.';
    }

    // Booth Number
    if (!boothNumber.trim()) {
      newErrors.boothNumber = 'Booth number is required.';
    } else if (!boothNumberPattern.test(boothNumber)) {
      newErrors.boothNumber = 'Invalid booth number. Only letters, numbers and hyphens allowed.';
    }

    // Location (optional or required depending)
    if (location && !textPattern.test(location)) {
      newErrors.location = 'Invalid location. Only letters, numbers, spaces, commas, apostrophes, parentheses allowed.';
    }

    // Size
    if (!size.trim()) {
      newErrors.size = 'Size is required.';
    } else if (!textPattern.test(size)) {
      newErrors.size = 'Invalid size. Only letters, numbers, spaces etc allowed.';
    }

    // Exhibitor (optional)
    if (exhibitor && !textPattern.test(exhibitor)) {
      newErrors.exhibitor = 'Invalid exhibitor name.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    try {
      await axios.post('http://localhost:2000/api/booths', {
        expo: expoId,
        boothNumber,
        location,
        size,
        exhibitor: exhibitor || null,
        status
      });
      navigate("/dashboard/viewbooth");

      // Reset form
      setExpoId('');
      setBoothNumber('');
      setLocation('');
      setSize('');
      setExhibitor('');
      setStatus('available');
      setErrors({});
    } catch (err) {
      console.error(err);
      // You can also set a generic error state and show it somewhere
      alert('Error adding booth');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center items-center mt-10">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-6 w-full max-w-xl">
        <legend className="fieldset-legend text-lg">Add Booth</legend>

        {/* Expo Dropdown */}
        <label className="label">Select Expo</label>
        <select
          value={expoId}
          onChange={(e) => setExpoId(e.target.value)}
          className={`select select-bordered w-full mb-2 ${errors.expoId ? 'border-red-500' : ''}`}
        >
          <option value="">Select Expo</option>
          {expoList.map((expo) => (
            <option key={expo._id} value={expo._id}>
              {expo.title}
            </option>
          ))}
        </select>
        {errors.expoId && <p className="text-red-500 text-sm mb-2">{errors.expoId}</p>}

        {/* Booth Number */}
        <label className="label">Booth Number</label>
        <input
          type="text"
          className={`input input-bordered w-full mb-2 ${errors.boothNumber ? 'border-red-500' : ''}`}
          value={boothNumber}
          onChange={(e) => setBoothNumber(e.target.value)}
        />
        {errors.boothNumber && <p className="text-red-500 text-sm mb-2">{errors.boothNumber}</p>}

        {/* Location */}
        <label className="label">Location</label>
        <input
          type="text"
          className={`input input-bordered w-full mb-2 ${errors.location ? 'border-red-500' : ''}`}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        {errors.location && <p className="text-red-500 text-sm mb-2">{errors.location}</p>}

        {/* Size */}
        <label className="label">Size</label>
        <input
          type="text"
          className={`input input-bordered w-full mb-2 ${errors.size ? 'border-red-500' : ''}`}
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />
        {errors.size && <p className="text-red-500 text-sm mb-2">{errors.size}</p>}

        {/* Exhibitor */}
        <label className="label">Assign Exhibitor (optional)</label>
        <select
          value={exhibitor}
          onChange={(e) => setExhibitor(e.target.value)}
          className={`select select-bordered w-full mb-2 ${errors.exhibitor ? 'border-red-500' : ''}`}
        >
          <option value="">Unassigned</option>
          {userList.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} – {u.productsOrServices}
            </option>
          ))}
        </select>
        {errors.exhibitor && <p className="text-red-500 text-sm mb-2">{errors.exhibitor}</p>}

        {/* Status */}
        <label className="label">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="select select-bordered w-full mb-4"
        >
          <option value="available">Available</option>
          <option value="reserved">Reserved</option>
          <option value="occupied">Occupied</option>
        </select>

        <button
          type="submit"
          className="btn btn-neutral w-full hover:bg-amber-500 hover:border-0 transition-all duration-400"
        >
          Add Booth
        </button>
      </fieldset>
    </form>
  );
};

export default AssignBooth;

