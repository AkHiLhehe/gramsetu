import { useForm } from '../../hooks/useForm';

const FarmerForm = ({ initialData = {}, onSubmit, onCancel, loading = false }) => {
  const { formData, handleChange, handleSubmit } = useForm({
    name: initialData.name || '',
    location: initialData.location || '',
    soil_type: initialData.soil_type || '',
    contact: initialData.contact || ''
  }, onSubmit);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Farmer Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="input"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Soil Type
        </label>
        <select
          name="soil_type"
          value={formData.soil_type}
          onChange={handleChange}
          className="input"
          required
        >
          <option value="">Select Soil Type</option>
          <option value="Loam">Loam</option>
          <option value="Clay Loam">Clay Loam</option>
          <option value="Sandy Loam">Sandy Loam</option>
          <option value="Clay">Clay</option>
          <option value="Sandy">Sandy</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Contact Information
        </label>
        <input
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          className="input"
          required
        />
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary flex-1 disabled:opacity-50"
        >
          {loading ? 'Saving...' : initialData.id ? 'Update Farmer' : 'Add Farmer'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn bg-gray-300 text-gray-700 hover:bg-gray-400 flex-1"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default FarmerForm;