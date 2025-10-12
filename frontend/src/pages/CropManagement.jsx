import { Edit, Package, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import CropForm from '../components/forms/CropForm';
import { cropAPI } from '../services/api';

const CropManagement = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCrop, setEditingCrop] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    loadCrops();
  }, []);

  const loadCrops = async () => {
    try {
      const response = await cropAPI.getAll();
      setCrops(response.data);
    } catch (error) {
      console.error('Failed to load crops:', error);
      alert('Failed to load crops');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingCrop) {
        await cropAPI.update(editingCrop.id, formData);
      } else {
        await cropAPI.create(formData);
      }
      await loadCrops();
      setShowModal(false);
      setEditingCrop(null);
    } catch (error) {
      console.error('Failed to save crop:', error);
      alert('Failed to save crop');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (crop) => {
    setEditingCrop(crop);
    setShowModal(true);
  };

  const handleDelete = async (cropId) => {
    if (!window.confirm('Are you sure you want to delete this crop?')) return;

    try {
      await cropAPI.delete(cropId);
      await loadCrops();
    } catch (error) {
      console.error('Failed to delete crop:', error);
      alert('Failed to delete crop');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCrop(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Crop Management</h1>
            <p className="text-gray-600 mt-2">Manage crops and their information</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Add Crop
          </button>
        </div>
      </div>

      {/* Crops List */}
      <div className="bg-white rounded-lg shadow-sm">
        {loading ? (
          <LoadingSpinner text="Loading crops..." />
        ) : (
          <>
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Package size={20} className="text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">
                  {crops.length} {crops.length === 1 ? 'Crop' : 'Crops'}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Soil Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Season
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price per kg
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Farmer ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {crops.map((crop) => (
                    <tr key={crop.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{crop.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {crop.soil_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{crop.season}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">₹{crop.price_per_kg}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {crop.farmer_id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(crop)}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(crop.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {crops.length === 0 && (
              <div className="text-center py-12">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No crops</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by adding a new crop.</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingCrop ? 'Edit Crop' : 'Add New Crop'}
      >
        <CropForm
          initialData={editingCrop || {}}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          loading={formLoading}
        />
      </Modal>
    </div>
  );
};

export default CropManagement;