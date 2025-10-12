import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import ContactSellerModal from './ContactSellerModal';

const MarketListingCard = ({ listing }) => {
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{listing.crop?.name || 'Crop'}</h3>
            <p className="text-gray-600 text-sm">by {listing.vendor?.name || 'Vendor'}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-600">₹{listing.price}/kg</p>
            <p className="text-sm text-gray-500">Available: {listing.quantity} kg</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin size={16} className="mr-2" />
            <span>{listing.vendor?.location || 'Location not specified'}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone size={16} className="mr-2" />
            <span>{listing.vendor?.contact || 'Contact not available'}</span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setShowContactModal(true)}
            className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center justify-center"
          >
            <MessageCircle size={16} className="mr-2" />
            Contact Seller
          </button>
        </div>
      </div>

      <ContactSellerModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        listing={listing}
      />
    </>
  );
};

export default MarketListingCard;