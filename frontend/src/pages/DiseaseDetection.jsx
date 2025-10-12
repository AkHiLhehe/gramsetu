import { AlertTriangle, CheckCircle, Info, ScanSearch, Upload } from 'lucide-react';
import { useState } from 'react';
import DiseaseChart from '../components/analytics/DiseaseChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { analyticsAPI } from '../services/api';

const DiseaseDetection = () => {
  const [formData, setFormData] = useState({
    crop_name: '',
    temperature: 25.0,
    humidity: 60.0,
    soil_type: 'Loamy'
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image || !formData.crop_name) {
      alert('Please select an image and enter crop name');
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append('file', image);
      submitData.append('crop_name', formData.crop_name);
      submitData.append('temperature', formData.temperature);
      submitData.append('humidity', formData.humidity);
      submitData.append('soil_type', formData.soil_type);

      const response = await analyticsAPI.detectDiseaseFromImage(submitData);
      setResult(response.data);
    } catch (error) {
      console.error('Failed to detect disease:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setFormData({
      crop_name: '',
      temperature: 25.0,
      humidity: 60.0,
      soil_type: 'Loamy'
    });
    setImage(null);
    setImagePreview(null);
    setResult(null);
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'red';
      case 'medium':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'gray';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high':
      case 'higher':
      case 'critical':
        return 'red';
      case 'medium':
      case 'moderate':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'gray';
    }
  };

  const cropTypes = [
    'Apple', 'Blueberry', 'Cherry', 'Corn', 'Grape', 'Orange', 'Peach',
    'Pepper', 'Potato', 'Raspberry', 'Soybean', 'Squash', 'Strawberry', 'Tomato'
  ];

  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Silty'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Disease Detection</h1>
            <p className="text-gray-600 mt-2">
              Upload crop leaf images for AI-powered disease detection and treatment recommendations
            </p>
          </div>
          {result && (
            <button
              onClick={clearForm}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              New Analysis
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Crop Image
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer block">
                  {imagePreview ? (
                    <div className="space-y-2">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="mx-auto h-32 w-32 object-cover rounded-lg"
                      />
                      <p className="text-sm text-green-600 font-medium">{image.name}</p>
                      <p className="text-xs text-gray-500">Click to change image</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                      <p className="text-sm text-gray-600">Click to upload image</p>
                      <p className="text-xs text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Crop Details */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Crop Name
              </label>
              <select
                name="crop_name"
                value={formData.crop_name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select Crop Type</option>
                {cropTypes.map((crop) => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Temperature (°C)
                </label>
                <input
                  type="number"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  step="0.1"
                  min="-10"
                  max="50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Humidity (%)
                </label>
                <input
                  type="number"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  step="0.1"
                  min="0"
                  max="100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Soil Type
              </label>
              <select
                name="soil_type"
                value={formData.soil_type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {soilTypes.map((soil) => (
                  <option key={soil} value={soil}>{soil}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !image}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <ScanSearch size={20} className="mr-2" />
              )}
              {loading ? 'Analyzing...' : 'Detect Disease'}
            </button>
          </form>

          {/* Environmental Risk Assessment */}
          {formData.crop_name && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Environmental Risk Assessment</h4>
              <div className="space-y-2 text-xs text-blue-700">
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className={formData.temperature > 30 ? 'font-medium text-yellow-600' : 'font-medium'}>
                    {formData.temperature}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Humidity:</span>
                  <span className={formData.humidity > 75 ? 'font-medium text-yellow-600' : 'font-medium'}>
                    {formData.humidity}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Soil Type:</span>
                  <span className="font-medium">{formData.soil_type}</span>
                </div>
                <div className="mt-2 text-xs">
                  {formData.humidity > 75 && formData.temperature > 25 && (
                    <p className="text-yellow-600">⚠️ High humidity and temperature may increase disease risk</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          {loading ? (
            <LoadingSpinner text="Analyzing image for disease patterns..." />
          ) : result ? (
            <div className="space-y-6">
              {/* Primary Prediction */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Detection Results</h2>
                
                <div className={`p-4 rounded-lg border-l-4 border-${getSeverityColor(result.image_analysis?.primary_prediction?.severity)}-500 bg-${getSeverityColor(result.image_analysis?.primary_prediction?.severity)}-50`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {result.image_analysis?.primary_prediction?.disease}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Confidence: {result.image_analysis?.primary_prediction?.confidence}%
                      </p>
                      <p className="text-sm text-gray-600">
                        Status: {result.image_analysis?.is_healthy ? 'Healthy' : 'Diseased'}
                      </p>
                    </div>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-${getSeverityColor(result.image_analysis?.primary_prediction?.severity)}-100 text-${getSeverityColor(result.image_analysis?.primary_prediction?.severity)}-800`}>
                      {result.image_analysis?.primary_prediction?.severity} Severity
                    </span>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Treatment Recommendation:</h4>
                    <p className="text-sm text-gray-700">
                      {result.image_analysis?.primary_prediction?.treatment_recommendation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Combined Risk Assessment */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Image Analysis</h4>
                      <div className={`p-3 rounded-lg border-l-4 border-${getRiskColor(result.image_analysis?.primary_prediction?.risk_level)}-500 bg-${getRiskColor(result.image_analysis?.primary_prediction?.risk_level)}-50`}>
                        <div className="flex items-center">
                          {result.image_analysis?.primary_prediction?.risk_level === 'Critical' ? (
                            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                          ) : (
                            <Info className="h-5 w-5 text-yellow-500 mr-2" />
                          )}
                          <span className="font-medium capitalize">{result.image_analysis?.primary_prediction?.risk_level} Risk</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Based on visual analysis of the uploaded image
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Environmental Analysis</h4>
                      <div className={`p-3 rounded-lg border-l-4 border-${getRiskColor(result.environmental_analysis?.predicted_disease_risk)}-500 bg-${getRiskColor(result.environmental_analysis?.predicted_disease_risk)}-50`}>
                        <div className="flex items-center">
                          {result.environmental_analysis?.predicted_disease_risk === 'High' ? (
                            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                          ) : (
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                          )}
                          <span className="font-medium capitalize">{result.environmental_analysis?.predicted_disease_risk} Risk</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Based on temperature, humidity, and soil conditions
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Confidence Distribution</h4>
                    <DiseaseChart data={result} />
                  </div>
                </div>

                {/* Combined Risk Summary */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Overall Assessment</h4>
                  <p className="text-sm text-gray-700">
                    <strong>Combined Disease Risk:</strong> <span className={`font-medium text-${getRiskColor(result.combined_disease_risk)}-600`}>{result.combined_disease_risk}</span>
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Recommendation:</strong> {result.recommendation}
                  </p>
                </div>
              </div>

              {/* Alternative Predictions */}
              {result.image_analysis?.alternative_predictions && result.image_analysis.alternative_predictions.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Alternative Predictions</h3>
                  <div className="space-y-3">
                    {result.image_analysis.alternative_predictions.map((prediction, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="text-sm font-medium text-gray-700">{prediction.disease}</span>
                          <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            prediction.status === 'Healthy' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {prediction.status}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {prediction.confidence}% confidence
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Prevention Tips */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Prevention & Management</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Immediate Actions</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Isolate affected plants if possible
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Apply recommended treatment immediately
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Monitor nearby plants for early signs
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Long-term Prevention</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Practice crop rotation
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Ensure proper spacing for air circulation
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Use disease-resistant varieties when available
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-gray-400 mb-4">
                <ScanSearch className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Analysis Yet</h3>
              <p className="text-gray-500 mb-4">
                Upload a crop image to get AI-powered disease detection and treatment recommendations.
              </p>
              <div className="max-w-md mx-auto text-sm text-gray-600">
                <p className="mb-2">Our AI can detect:</p>
                <ul className="space-y-1">
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Common fungal infections and blights
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Bacterial diseases and spots
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Viral infections and mosaic patterns
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Nutrient deficiencies and stress signs
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;