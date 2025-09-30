import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const ViewAssignBooth = () => {
  // Use a useEffect hook to dynamically add the toastify CSS from a CDN.
  // This avoids the compilation error by not using a direct file import.
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/react-toastify/9.1.1/ReactToastify.css';
    document.head.appendChild(link);
  }, []);

  const [expoId, setExpoId] = useState('');
  const [expoList, setExpoList] = useState([]);
  const [userList, setUserList] = useState([]);
  const [booths, setBooths] = useState([]);
  const [editingBooth, setEditingBooth] = useState(null);
  const [updatedBooth, setUpdatedBooth] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    const fetchExpos = async () => {
      try {
        const res = await axios.get('http://localhost:2000/api/expos');
        setExpoList(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:2000/api/exhibitors/approved');
        setUserList(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchExpos();
    fetchUsers();
  }, []);

  useEffect(() => {
    if (expoId) {
      axios
        .get(`http://localhost:2000/api/booths/${expoId}`)
        .then((res) => setBooths(res.data))
        .catch(console.error);
    } else {
      setBooths([]);
    }
  }, [expoId]);

  const handleEdit = (booth) => {
    setEditingBooth(booth._id);
    setUpdatedBooth({
      ...booth,
      exhibitor: booth.exhibitor?._id || '',
      status: booth.status || 'available',
    });
  };

  const handleCancel = () => {
    setEditingBooth(null);
    setUpdatedBooth({});
  };

  const handleSave = async () => {
    try {
      const payload = {
        ...updatedBooth,
        exhibitor: updatedBooth.exhibitor || null,
      };
      const res = await axios.put(`http://localhost:2000/api/booths/${updatedBooth._id}`, payload);
      setBooths((prev) =>
        prev.map((b) => (b._id === updatedBooth._id ? res.data : b))
      );
      setEditingBooth(null);
      setUpdatedBooth({});
      toast.success("Booth data updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error('Failed to update booth.');
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };
  
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:2000/api/booths/${deleteId}`);
      setBooths(prevBooths => prevBooths.filter(booth => booth._id !== deleteId));
      setShowModal(false);
      setDeleteId(null);
      toast.success("Booth deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete booth.');
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 font-sans bg-gray-50 min-h-screen">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-800">Booths Plan</h2>
      
      <ToastContainer position="top-right" autoClose={3000} />

      <select
        value={expoId}
        onChange={(e) => setExpoId(e.target.value)}
        className="block w-full max-w-lg mb-6 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">Select Expo</option>
        {expoList.map((expo) => (
          <option key={expo._id} value={expo._id}>
            {expo.title}
          </option>
        ))}
      </select>

      {!expoId && (
        <div className="p-4 bg-red-100 text-red-700 border border-red-200 rounded-md text-center font-bold">
          Please select an expo to view booths.
        </div>
      )}

      {expoId && booths.length === 0 && (
        <div className="p-4 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded-md text-center">
          No booths are assigned to this expo.
        </div>
      )}

      {/* Desktop Table View */}
      {expoId && booths.length > 0 && (
        <div className="overflow-x-auto rounded-lg shadow-md hidden md:block">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Booth #</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Location</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Size</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Exhibitor</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {booths.map((b) => (
                <tr key={b._id}>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {editingBooth === b._id ? (
                      <input
                        type="text"
                        className="w-24 p-1 border border-gray-300 rounded-md"
                        value={updatedBooth.boothNumber}
                        onChange={(e) => setUpdatedBooth({ ...updatedBooth, boothNumber: e.target.value })}
                      />
                    ) : (
                      b.boothNumber
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {editingBooth === b._id ? (
                      <input
                        type="text"
                        className="w-24 p-1 border border-gray-300 rounded-md"
                        value={updatedBooth.location}
                        onChange={(e) => setUpdatedBooth({ ...updatedBooth, location: e.target.value })}
                      />
                    ) : (
                      b.location
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {editingBooth === b._id ? (
                      <input
                        type="text"
                        className="w-24 p-1 border border-gray-300 rounded-md"
                        value={updatedBooth.size}
                        onChange={(e) => setUpdatedBooth({ ...updatedBooth, size: e.target.value })}
                      />
                    ) : (
                      b.size
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {editingBooth === b._id ? (
                      <select
                        className="p-1 border border-gray-300 rounded-md w-36"
                        value={updatedBooth.exhibitor}
                        onChange={(e) => setUpdatedBooth({ ...updatedBooth, exhibitor: e.target.value })}
                      >
                        <option value="">Unassigned</option>
                        {userList.map((u) => (
                          <option key={u._id} value={u._id}>
                            {u.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      b.exhibitor?.name || 'Unassigned'
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {editingBooth === b._id ? (
                      <select
                        className="p-1 border border-gray-300 rounded-md w-36"
                        value={updatedBooth.status}
                        onChange={(e) => setUpdatedBooth({ ...updatedBooth, status: e.target.value })}
                      >
                        <option value="available">Available</option>
                        <option value="reserved">Reserved</option>
                        <option value="occupied">Occupied</option>
                      </select>
                    ) : (
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        b.status === 'available' ? 'bg-green-100 text-green-800' :
                        b.status === 'reserved' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {b.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium space-x-2 flex items-center ">
                    {editingBooth === b._id ? (
                      <>
                        <button
                          onClick={handleSave}
                        className="px-4 py-2 bg-black text-white rounded-md hover:bg-amber-500 transition-colors flex-1"

                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="px-3 py-1 bg-amber-500 text-white rounded-md hover:bg-black transition-colors"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(b)}
                          className="px-3 py-1 bg-black text-white rounded-md hover:bg-amber-500 transition-colors"
                        >
                          Update
                        </button>
                        <button
                          onClick={() => confirmDelete(b._id)}
                          className="px-3 py-1 bg-amber-500 text-white rounded-md hover:bg-black transition-colors"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Mobile/Card View */}
      {expoId && booths.length > 0 && (
        <div className="md:hidden space-y-4">
          {booths.map((b) => (
            <div key={b._id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
              {editingBooth === b._id ? (
                // Editing view for cards
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Booth #</label>
                    <input
                      type="text"
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={updatedBooth.boothNumber}
                      onChange={(e) => setUpdatedBooth({ ...updatedBooth, boothNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Location</label>
                    <input
                      type="text"
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={updatedBooth.location}
                      onChange={(e) => setUpdatedBooth({ ...updatedBooth, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Size</label>
                    <input
                      type="text"
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={updatedBooth.size}
                      onChange={(e) => setUpdatedBooth({ ...updatedBooth, size: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Exhibitor</label>
                    <select
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={updatedBooth.exhibitor}
                      onChange={(e) => setUpdatedBooth({ ...updatedBooth, exhibitor: e.target.value })}
                    >
                      <option value="">Unassigned</option>
                      {userList.map((u) => (
                        <option key={u._id} value={u._id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Status</label>
                    <select
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={updatedBooth.status}
                      onChange={(e) => setUpdatedBooth({ ...updatedBooth, status: e.target.value })}
                    >
                      <option value="available">Available</option>
                      <option value="reserved">Reserved</option>
                      <option value="occupied">Occupied</option>
                    </select>
                  </div>
                  <div className="flex justify-end mt-4 space-x-2">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 2 bg-amber-500 text-white rounded-md hover:bg-black transition-colors flex-1"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 bg-black text-white rounded-md hover:bg-amber-500 transition-colors flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // Read-only view for cards
                <>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-bold text-gray-900">Booth #{b.boothNumber}</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      b.status === 'available' ? 'bg-green-100 text-green-800' :
                      b.status === 'reserved' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-500 w-1/3">Location:</span>
                      <span className="w-2/3">{b.location}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-500 w-1/3">Size:</span>
                      <span className="w-2/3">{b.size}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-500 w-1/3">Exhibitor:</span>
                      <span className="w-2/3">{b.exhibitor?.name || 'Unassigned'}</span>
                    </div>
                  </div>
                  <div className="flex justify-end mt-4 space-x-2">
                    <button
                      onClick={() => handleEdit(b)}
                      className="px-4 py-2 bg-black text-white text-sm rounded-md hover:bg-blue-600 transition-colors flex-1"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => confirmDelete(b._id)}
                      className="px-4 py-2 bg-amber-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors flex-1"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0  bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm">
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Confirm Delete</h3>
              <p className="mb-6 text-gray-700">Are you sure you want to delete this booth?</p>
              <div className="flex justify-end gap-3">
                <button
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                  onClick={handleDelete}
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewAssignBooth;
