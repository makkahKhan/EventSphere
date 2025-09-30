

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const AddExhibitorApplication = () => {
  const [expoId, setExpoId] = useState("");
  const [companyDetails, setCompanyDetails] = useState("");
  const [products, setProducts] = useState("");
  const [documents, setDocuments] = useState("");
  const [expoList, setExpoList] = useState([]);
    const navigate = useNavigate();

  // For error messages
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // fetch expos for dropdown
    axios
      .get("http://localhost:2000/api/expos")
      .then((res) => setExpoList(res.data))
      .catch((err) => console.error("Error fetching expos:", err));
  }, []);

  const validate = () => {
    const newErrors = {};

    // Pattern: alphanumeric, spaces, basic punctuation (.,'()-)
    const textPattern = /^[a-zA-Z0\s,'()\-\&]+$/;

    if (!expoId) {
      newErrors.expoId = "Expo selection is required.";
    }

    if (!companyDetails) {
      newErrors.companyDetails = "Company name is required.";
    } else if (!textPattern.test(companyDetails)) {
      newErrors.companyDetails = "Invalid characters in company name.";
    }

    if (!products) {
      newErrors.products = "Products / Services is required.";
    } else if (!textPattern.test(products)) {
      newErrors.products = "Invalid characters in products / services.";
    }

    if (documents) {
      // documents is optional, but if provided, check pattern
      if (!textPattern.test(documents)) {
        newErrors.documents = "Invalid characters in documents field.";
      }
    }

    setErrors(newErrors);

    // returns whether form is valid
    return Object.keys(newErrors).length === 0;
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const exhibitorId = localStorage.getItem("userId");
      const role = localStorage.getItem("role");

      if (role !== "exhibitor") {
        alert("Only exhibitors can apply!");
        return;
      }

      await axios.post("http://localhost:2000/api/exhibitors/apply", {
        exhibitor: exhibitorId,
        expoId,
        companyDetails,
        products,
        documents
      });
      navigate("/exhibitorsDashboard/myApplication");

      // reset form
      setExpoId("");
      setCompanyDetails("");
      setProducts("");
      setDocuments("");
      setErrors({});

      alert("Application submitted successfully!");
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Failed to submit application");
    }
  };

  return (
    <div className="flex justify-center items-center py-8 px-4">
      <form
        onSubmit={handleApplicationSubmit}
        className="w-full max-w-xl bg-white shadow-md rounded-lg p-6 space-y-4"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Exhibitor Application
        </h2>

        {/* Expo Dropdown */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Select Expo <span className="text-red-500">*</span></label>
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
          {errors.expoId && (
            <p className="text-red-500 text-sm mt-1">{errors.expoId}</p>
          )}
        </div>

        {/* Company Name */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Company Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            className={`input input-bordered w-full ${errors.companyDetails ? 'border-red-500' : ''}`}
            value={companyDetails}
            onChange={(e) => setCompanyDetails(e.target.value)}
          />
          {errors.companyDetails && (
            <p className="text-red-500 text-sm mt-1">{errors.companyDetails}</p>
          )}
        </div>

        {/* Products / Services */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Products / Services <span className="text-red-500">*</span></label>
          <textarea
            className={`textarea textarea-bordered w-full ${errors.products ? 'border-red-500' : ''}`}
            value={products}
            onChange={(e) => setProducts(e.target.value)}
            rows={3}
          />
          {errors.products && (
            <p className="text-red-500 text-sm mt-1">{errors.products}</p>
          )}
        </div>

        {/* Documents */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Supporting Documents (link or file name)</label>
          <input
            type="text"
            className={`input input-bordered w-full ${errors.documents ? 'border-red-500' : ''}`}
            value={documents}
            onChange={(e) => setDocuments(e.target.value)}
          />
          {errors.documents && (
            <p className="text-red-500 text-sm mt-1">{errors.documents}</p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-neutral w-full py-2 mt-4 hover:bg-amber-500 hover:border-0 transition-all duration-400"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default AddExhibitorApplication;
