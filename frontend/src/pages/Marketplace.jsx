import { MapPin, Search, Store } from 'lucide-react';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import MarketFilters from '../components/market/MarketFilters';
import MarketListingCard from '../components/market/MarketListingCard';
import { marketAPI } from '../services/api';

const Marketplace = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    crop_type: '',
    min_price: '',
    max_price: ''
  });

  useEffect(() => {
    loadListings();
  }, []);

  useEffect(() => {
    filterListings();
  }, [listings, filters, searchTerm]);

  const loadListings = async () => {
    try {
      const response = await marketAPI.getListings();
      setListings(response.data);
    } catch (error) {
      console.error('Failed to load listings:', error);
      alert('Failed to load market listings');
    } finally {
      setLoading(false);
    }
  };

  const filterListings = () => {
    let filtered = listings;

    // Apply search term filter
    if (searchTerm) {
      filtered = filtered.filter(listing =>
        listing.crop?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.vendor?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply location filter
    if (filters.location) {
      filtered = filtered.filter(listing =>
        listing.vendor?.location?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Apply crop type filter
    if (filters.crop_type) {
      filtered = filtered.filter(listing =>
        listing.crop?.name?.toLowerCase().includes(filters.crop_type.toLowerCase())
      );
    }

    // Apply price filters
    if (filters.min_price) {
      filtered = filtered.filter(listing => listing.price >= parseFloat(filters.min_price));
    }

    if (filters.max_price) {
      filtered = filtered.filter(listing => listing.price <= parseFloat(filters.max_price));
    }

    setFilteredListings(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilters({});
  };

  const getUniqueLocations = () => {
    const locations = listings
      .map(listing => listing.vendor?.location)
      .filter(Boolean)
      .filter((location, index, self) => self.indexOf(location) === index);
    return locations;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
            <p className="text-gray-600 mt-2">Browse and connect with crop sellers</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin size={16} />
            <span>{getUniqueLocations().length} locations available</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search crops or vendors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{filteredListings.length} listings found</span>
            {(searchTerm || Object.values(filters).some(Boolean)) && (
              <button
                onClick={clearSearch}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <MarketFilters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Listings Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <LoadingSpinner text="Loading market listings..." />
          ) : (
            <>
              {filteredListings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredListings.map((listing) => (
                    <MarketListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                  <Store className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No listings found</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {listings.length === 0
                      ? 'No market listings available at the moment.'
                      : 'No listings match your search criteria. Try adjusting your filters.'}
                  </p>
                  {(searchTerm || Object.values(filters).some(Boolean)) && (
                    <button
                      onClick={clearSearch}
                      className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Clear search and filters
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;