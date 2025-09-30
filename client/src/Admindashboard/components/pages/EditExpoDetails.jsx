

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditExpoDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editExpoId, setEditExpoId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editTheme, setEditTheme] = useState('');
  const [editImg, setEditImg] = useState(null);   // ✅ store new image file
  const [previewImg, setPreviewImg] = useState(null); // ✅ preview existing/new image

  // Fetch expo details 
  useEffect(() => {
    const fetchExpoDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:2000/api/expos/${id}`);
        const data = res.data;

        setEditExpoId(data._id);
        setEditTitle(data.title);
        setEditStartDate(data.startDate?.slice(0, 10) || "");
        setEditEndDate(data.endDate?.slice(0, 10) || "");
        setEditLocation(data.location);
        setEditDescription(data.description);
        setEditTheme(data.theme);

        if (data.img) {
          setPreviewImg(`http://localhost:2000/uploads/${data.img}`);
        }
      } catch (error) {
        console.error("Error fetching expo details:", error);
      }
    };

    fetchExpoDetails();
  }, [id]);

  // Handle form submission
  const handleEdit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", editTitle);
    formData.append("startDate", editStartDate);
    formData.append("endDate", editEndDate);
    formData.append("location", editLocation);
    formData.append("description", editDescription);
    formData.append("theme", editTheme);

    if (editImg) {
      formData.append("img", editImg); // ✅ add file only if new image selected
    }

    try {
      const response = await axios.put(
        `http://localhost:2000/api/expos/${id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log(response.data.message || "Expo updated successfully");
      navigate("/dashboard/viewExpoDetails");
    } catch (error) {
      console.error("Error updating expo:", error);
    }
  };

  return (
    <form onSubmit={handleEdit} className='flex justify-center items-center mt-10'>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-6 w-full max-w-xl">
        <legend className="fieldset-legend">Edit Expo Details</legend>
        <input type="hidden" value={editExpoId || ""} readOnly />

        <label className="label">Expo Title</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
        />

        <label className="label">Start Date</label>
        <input
          type="date"
          className="input input-bordered w-full"
          value={editStartDate}
          onChange={(e) => setEditStartDate(e.target.value)}
        />

        <label className="label">End Date</label>
        <input
          type="date"
          className="input input-bordered w-full"
          value={editEndDate}
          onChange={(e) => setEditEndDate(e.target.value)}
        />

        <label className="label">Expo Location</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={editLocation}
          onChange={(e) => setEditLocation(e.target.value)}
        />

        <label className="label">Expo Description</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
        />

        <label className="label">Expo Theme</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={editTheme}
          onChange={(e) => setEditTheme(e.target.value)}
        />

        <label className="label">Expo Image</label>
        {previewImg && (
          <img
            src={previewImg}
            alt="Expo Preview"
            className="w-24 h-24 object-cover rounded-md border mb-2"
          />
        )}
        <input
          type="file"
          className="file-input file-input-bordered w-full"
          onChange={(e) => {
            setEditImg(e.target.files[0]);
            setPreviewImg(URL.createObjectURL(e.target.files[0]));
          }}
        />

        <button type="submit" className="btn btn-neutral mt-4">Save Changes</button>
      </fieldset>
    </form>
  );
};

export default EditExpoDetails;
