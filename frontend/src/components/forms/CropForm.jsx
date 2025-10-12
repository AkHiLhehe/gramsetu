import { useForm } from '../../hooks/useForm';

const CropForm = ({ initialData = {}, onSubmit, onCancel, loading = false }) => {
  const { formData, handleChange, handleSubmit } = useForm({
    name: initialData.name || '',
    soil_type: initialData.soil_type || '',
    season: initialData.season || 'All',
    price_per_kg: initialData.price_per_kg || '',
    farmer_id: initialData.farmer_id || 1
  }, onSubmit);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Crop Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input"
          placeholder="Enter crop name"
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
          Season
        </label>
        <select
          name="season"
          value={formData.season}
          onChange={handleChange}
          className="input"
          required
        >
          <option value="All">All</option>
          <option value="Winter">Winter</option>
          <option value="Summer">Summer</option>
          <option value="Monsoon">Monsoon</option>
          <option value="Rabi">Rabi</option>
          <option value="Kharif">Kharif</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Price per kg (₹)
        </label>
        <input
          type="number"
          name="price_per_kg"
          value={formData.price_per_kg}
          onChange={handleChange}
          step="0.01"
          min="0"
          className="input"
          placeholder="0.00"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Farmer ID
        </label>
        <input
          type="number"
          name="farmer_id"
          value={formData.farmer_id}
          onChange={handleChange}
          min="1"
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
          {loading ? 'Saving...' : initialData.id ? 'Update Crop' : 'Add Crop'}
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

export default CropForm;