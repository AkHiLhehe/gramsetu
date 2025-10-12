import { Edit, Plus, Trash2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import FarmerForm from '../components/forms/FarmerForm';
import { farmerAPI } from '../services/api';

const FarmerManagement = () => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    loadFarmers();
  }, []);

  const loadFarmers = async () => {
    try {
      const response = await farmerAPI.getAll();
      setFarmers(response.data);
    } catch (error) {
      console.error('Failed to load farmers:', error);
      alert('Failed to load farmers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingFarmer) {
        // Update farmer
        await farmerAPI.update(editingFarmer.id, formData);
      } else {
        // Create farmer
        await farmerAPI.create(formData);
      }
      await loadFarmers();
      setShowModal(false);
      setEditingFarmer(null);
    } catch (error) {
      console.error('Failed to save farmer:', error);
      alert('Failed to save farmer');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (farmer) => {
    setEditingFarmer(farmer);
    setShowModal(true);
  };

  const handleDelete = async (farmerId) => {
    if (!window.confirm('Are you sure you want to delete this farmer?')) return;

    try {
      await farmerAPI.delete(farmerId);
      await loadFarmers();
    } catch (error) {
      console.error('Failed to delete farmer:', error);
      alert('Failed to delete farmer');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingFarmer(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Farmer Management</h1>
            <p className="text-gray-600 mt-2">Manage farmers and their information</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Add Farmer
          </button>
        </div>
      </div>

      {/* Farmers List */}
      <div className="bg-white rounded-lg shadow-sm">
        {loading ? (
          <LoadingSpinner text="Loading farmers..." />
        ) : (
          <>
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Users size={20} className="text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">
                  {farmers.length} {farmers.length === 1 ? 'Farmer' : 'Farmers'}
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
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Soil Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {farmers.map((farmer) => (
                    <tr key={farmer.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{farmer.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{farmer.location}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {farmer.soil_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {farmer.contact}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(farmer)}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(farmer.id)}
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

            {farmers.length === 0 && (
              <div className="text-center py-12">
                <Users className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No farmers</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by adding a new farmer.</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingFarmer ? 'Edit Farmer' : 'Add New Farmer'}
      >
        <FarmerForm
          initialData={editingFarmer || {}}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          loading={formLoading}
        />
      </Modal>
    </div>
  );
};

export default FarmerManagement;