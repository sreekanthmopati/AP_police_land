import React, { useState } from 'react';
import { 
  ArrowLeft,
  FileText, 
  MapPin, 
  User, 
  Calendar, 
  Ruler, 
  Shield, 
  Download,
  Eye,
  Home,
  Building,
  Trees,
  Factory,
  X
} from 'lucide-react';
import LandMap from './LandMap';

const LandDetails = ({ landId = 1 }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDocument, setSelectedDocument] = useState(null);

  // Mock data - replace with actual data fetching based on landId
  const landData = {
    id: 1,
    surveyNo: "SY-2024-001",
    village: "Machilipatnam",
    district: "Krishna",
    mandal: "Machilipatnam Mandal",
    state: "Andhra Pradesh",
    pincode: "521001",
    area: "2.5",
    landType: "Agricultural",
    owner: {
      name: "Rajesh Kumar",
      fatherName: "Ramesh Kumar",
      aadhaar: "XXXX-XXXX-1234",
      phone: "+91 98765 43210",
      address: "123, MG Road, Machilipatnam, Krishna - 521001"
    },
    registrationDate: "2023-05-15",
    lastUpdated: "2024-01-15",
    marketValue: "₹1,25,00,000",
    propertyTax: "₹15,000",
    coordinates: {
      latitude: "16.1860° N",
      longitude: "81.1300° E"
    },
    documents: [
      {
        id: 1,
        name: "Sale Deed",
        type: "Primary",
        uploadDate: "2023-05-15",
        size: "2.3 MB",
        url: "https://www.amttided.org/Images/ContentPages/LANDDEED2.jpg"
      },
      {
        id: 2,
        name: "Survey Settlement",
        type: "Secondary",
        uploadDate: "2023-05-16",
        size: "1.8 MB",
        url: "https://www.amttided.org/Images/ContentPages/LANDDEED2.jpg"
      },
      {
        id: 3,
        name: "Property Tax Receipt",
        type: "Supporting",
        uploadDate: "2024-01-10",
        size: "0.9 MB",
        url: "https://www.amttided.org/Images/ContentPages/LANDDEED2.jpg"
      },
      {
        id: 4,
        name: "Khata Certificate",
        type: "Primary",
        uploadDate: "2023-05-17",
        size: "1.5 MB",
        url: "https://www.amttided.org/Images/ContentPages/LANDDEED2.jpg"
      }
    ],
    boundaries: {
      north: "Survey No. 45 - Ram Prasad",
      south: "Survey No. 47 - Canal Road",
      east: "Survey No. 46 - Gita Devi",
      west: "Survey No. 44 - Municipal Land"
    },
    images: [
      "/assets/fuelstation2.jpg",
      "/assets/fuelstation1.webp",
      "/assets/fuelstation3.avif"
    ]
  };

  const getLandTypeIcon = (type) => {
    switch (type) {
      case 'Residential': return <Home className="w-5 h-5" />;
      case 'Commercial': return <Building className="w-5 h-5" />;
      case 'Agricultural': return <Trees className="w-5 h-5" />;
      case 'Industrial': return <Factory className="w-5 h-5" />;
      default: return <MapPin className="w-5 h-5" />;
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FileText className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <Shield className="w-4 h-4" /> },
    { id: 'location', label: 'Location', icon: <MapPin className="w-4 h-4" /> },
    { id: 'owner', label: 'Owner Details', icon: <User className="w-4 h-4" /> }
  ];

  const handleViewDocument = (document) => {
    setSelectedDocument(document);
  };

  const handleCloseDocument = () => {
    setSelectedDocument(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      {/* Document Viewer Modal */}
{selectedDocument && (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          {selectedDocument.name}
        </h3>
        <button
          onClick={handleCloseDocument}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      {/* Content (scrollable only here) */}
      <div className="flex-1 p-4 overflow-auto">
        <img
          src={selectedDocument.url}
          alt={selectedDocument.name}
          className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-lg mx-auto"
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50">
        <span className="text-sm text-gray-600">
          {selectedDocument.type} Document • {selectedDocument.size}
        </span>
        <button
          onClick={() => window.open(selectedDocument.url, "_blank")}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
      </div>
    </div>
  </div>
)}


      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-lg shadow-lg border-b-4 border-orange-500 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg border-2 border-orange-400">
                {getLandTypeIcon(landData.landType)}
                <span className="text-blue-900 font-bold text-sm ml-1">
                  {landData.landType.charAt(0)}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Survey No: {landData.surveyNo}
                </h1>
                <p className="text-blue-200">
                  {landData.village}, {landData.district}
                </p>
              </div>
            </div>
            <div className="mb-4">
              <button
                onClick={() => window.history.back()}
                className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow-lg transition-colors duration-200 border-2 border-orange-400"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg border border-blue-200 mb-6">
          <div className="border-b border-blue-100">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-blue-600 hover:text-blue-800 hover:border-blue-300'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Land Images */}
                <div className="lg:col-span-2">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg overflow-hidden mb-6 border-2 border-blue-200">
                    <img
                      src={landData.images[0]}
                      alt="Land view"
                      className="w-full h-80 object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {landData.images.slice(1).map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Land view ${index + 2}`}
                        className="w-full h-32 object-cover rounded-lg border-2 border-blue-200"
                      />
                    ))}
                  </div>
                </div>

                {/* Key Information */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 rounded-lg p-6 border-2 border-orange-400 shadow-lg">
                    <h3 className="text-lg font-semibold text-white mb-4">Land Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-blue-200">Area</span>
                        <span className="font-semibold text-white">{landData.area} acres</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-200">Type</span>
                        <span className="font-semibold text-white">{landData.landType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-200">Market Value</span>
                        <span className="font-semibold text-orange-400">{landData.marketValue}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-200">Property Tax</span>
                        <span className="font-semibold text-white">{landData.propertyTax}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200 p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">Boundaries</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="font-medium text-blue-800">North:</span>
                        <p className="text-blue-700 mt-1">{landData.boundaries.north}</p>
                      </div>
                      <div>
                        <span className="font-medium text-blue-800">South:</span>
                        <p className="text-blue-700 mt-1">{landData.boundaries.south}</p>
                      </div>
                      <div>
                        <span className="font-medium text-blue-800">East:</span>
                        <p className="text-blue-700 mt-1">{landData.boundaries.east}</p>
                      </div>
                      <div>
                        <span className="font-medium text-blue-800">West:</span>
                        <p className="text-blue-700 mt-1">{landData.boundaries.west}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-blue-900">Land Documents</h3>
                  <span className="text-sm text-blue-600">{landData.documents.length} documents</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {landData.documents.map((doc) => (
                    <div key={doc.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:border-orange-300">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-blue-900">{doc.name}</h4>
                            <p className="text-sm text-blue-700">{doc.type} Document</p>
                            <p className="text-xs text-blue-600 mt-1">
                              Uploaded: {doc.uploadDate} • {doc.size}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-4">
                        <button 
                          onClick={() => handleViewDocument(doc)}
                          className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View</span>
                        </button>
                        <button className="flex items-center space-x-1 bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg text-sm transition-colors">
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'location' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">Address Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-orange-500" />
                        <div>
                          <p className="font-medium text-blue-900">{landData.village}</p>
                          <p className="text-sm text-blue-700">{landData.mandal}, {landData.district}</p>
                          <p className="text-sm text-blue-700">{landData.state} - {landData.pincode}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">Coordinates</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Latitude:</span>
                        <span className="font-medium text-blue-900">{landData.coordinates.latitude}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Longitude:</span>
                        <span className="font-medium text-blue-900">{landData.coordinates.longitude}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps iframe */}
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg h-96 flex items-center justify-center overflow-hidden relative border-2 border-blue-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41270.31425265445!2d81.1307194!3d16.185790649999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a49e7bb8e2c3e69%3A0x7f88ffaeefbbd4b!2sMachilipatnam%2C%20Andhra%20Pradesh!5e1!3m2!1sen!2sin!4v1759079524233!5m2!1sen!2sin"
                    title="Land Location"
                    className="w-full h-full rounded-lg border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-blue-800 bg-white/80 px-3 py-1 rounded border border-blue-200">Map Preview</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'owner' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Owner Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-blue-900">{landData.owner.name}</p>
                        <p className="text-sm text-blue-700">S/o {landData.owner.fatherName}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 pt-4 border-t border-blue-200">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Aadhaar:</span>
                        <span className="font-medium text-blue-900">{landData.owner.aadhaar}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Phone:</span>
                        <span className="font-medium text-blue-900">{landData.owner.phone}</span>
                      </div>
                      <div>
                        <span className="text-blue-700">Address:</span>
                        <p className="font-medium text-blue-900 mt-1">{landData.owner.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Registration Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Registration Date:</span>
                      <span className="font-medium text-blue-900">{landData.registrationDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Last Updated:</span>
                      <span className="font-medium text-blue-900">{landData.lastUpdated}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Survey Number:</span>
                      <span className="font-medium text-blue-900">{landData.surveyNo}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandDetails;