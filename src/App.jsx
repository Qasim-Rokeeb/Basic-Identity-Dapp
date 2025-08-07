import React, { useState, useEffect } from 'react';
import { User, Shield, Check, X, Plus, Eye, AlertCircle, Loader2 } from 'lucide-react';

// Mock contract interaction hook
const useContract = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState('');
  
  const connectWallet = async () => {
    setTimeout(() => {
      setIsConnected(true);
      setAccount('0x742d35Cc6634C0532925a3b8D8c4532E69E7b8FD');
    }, 1000);
  };

  const addClaim = async (claimType, claimData, isPrivate = false) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          hash: '0x' + Math.random().toString(36).substr(2, 64),
          blockNumber: Math.floor(Math.random() * 1000000)
        });
      }, 2000);
    });
  };

  const verifyClaim = async (address, claimId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          isValid: Math.random() > 0.3,
          timestamp: Date.now(),
          issuer: '0x' + Math.random().toString(36).substr(2, 40)
        });
      }, 1500);
    });
  };

  const getClaims = async (address) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            type: 'Email',
            data: 'user@example.com',
            isPrivate: false,
            timestamp: Date.now() - 86400000,
            verified: true,
            issuer: 'self'
          },
          {
            id: 2,
            type: 'Age',
            data: '25',
            isPrivate: true,
            timestamp: Date.now() - 172800000,
            verified: false,
            issuer: 'self'
          },
          {
            id: 3,
            type: 'Location',
            data: 'New York, USA',
            isPrivate: false,
            timestamp: Date.now() - 259200000,
            verified: true,
            issuer: 'gov-verifier'
          }
        ]);
      }, 1000);
    });
  };

  return {
    isConnected,
    account,
    connectWallet,
    addClaim,
    verifyClaim,
    getClaims
  };
};

// Utility functions
const formatAddress = (addr) => {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
};

const formatTimestamp = (timestamp) => {
  return new Date(timestamp).toLocaleDateString();
};

// Wallet Connection Component
const WalletConnection = ({ onConnect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-8 h-8 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Basic Identity</h1>
        <p className="text-gray-600 mb-8">
          Store and verify identity claims on the blockchain with complete control over your data.
        </p>
        <button
          onClick={onConnect}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          Connect Wallet
        </button>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ account }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Basic Identity</h1>
            <p className="text-gray-600">Decentralized Identity Management</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Connected Account</p>
          <p className="text-lg font-mono text-indigo-600">{formatAddress(account)}</p>
        </div>
      </div>
    </div>
  );
};

// Navigation Tabs Component
const NavigationTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-1 mb-6">
      <div className="flex space-x-1">
        <button
          onClick={() => onTabChange('my-identity')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            activeTab === 'my-identity'
              ? 'bg-indigo-100 text-indigo-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          My Identity
        </button>
        <button
          onClick={() => onTabChange('verify')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            activeTab === 'verify'
              ? 'bg-indigo-100 text-indigo-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Verify Others
        </button>
      </div>
    </div>
  );
};

// Add Claim Form Component
const AddClaimForm = ({ onSubmit, onCancel, loading }) => {
  const [newClaim, setNewClaim] = useState({
    type: '',
    data: '',
    isPrivate: false
  });

  const claimTypes = [
    'Email', 'Phone', 'Name', 'Age', 'Location', 
    'Education', 'Employment', 'Certification', 'Social', 'Other'
  ];

  const handleSubmit = () => {
    if (!newClaim.type || !newClaim.data) return;
    
    onSubmit(newClaim);
    setNewClaim({ type: '', data: '', isPrivate: false });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Identity Claim</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Claim Type
          </label>
          <select
            value={newClaim.type}
            onChange={(e) => setNewClaim({...newClaim, type: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
          >
            <option value="">Select claim type</option>
            {claimTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Claim Data
          </label>
          <input
            type="text"
            value={newClaim.data}
            onChange={(e) => setNewClaim({...newClaim, data: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Enter claim information"
            required
          />
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="private"
            checked={newClaim.isPrivate}
            onChange={(e) => setNewClaim({...newClaim, isPrivate: e.target.checked})}
            className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <label htmlFor="private" className="text-sm text-gray-700">
            Make this claim private (not visible during verification)
          </label>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Adding...</span>
              </>
            ) : (
              <span>Add Claim</span>
            )}
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// Claim Item Component
const ClaimItem = ({ claim }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-sm font-medium">
              {claim.type}
            </span>
            {claim.verified ? (
              <span className="flex items-center text-green-600 text-sm">
                <Check className="w-4 h-4 mr-1" />
                Verified
              </span>
            ) : (
              <span className="flex items-center text-gray-500 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                Unverified
              </span>
            )}
            {claim.isPrivate && (
              <span className="text-orange-600 text-sm">🔒 Private</span>
            )}
          </div>
          <p className="text-gray-900 mt-1">
            {claim.isPrivate ? '••••••••••' : claim.data}
          </p>
          <p className="text-sm text-gray-500">
            Added {formatTimestamp(claim.timestamp)} • Issuer: {claim.issuer}
          </p>
        </div>
      </div>
    </div>
  );
};

// Claims List Component
const ClaimsList = ({ claims, loading, onAddClaim, showAddForm, onToggleAddForm }) => {
  return (
    <div className="space-y-6">
      {/* Add Claim Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Identity Claims</h2>
            <p className="text-gray-600">Manage your on-chain identity information</p>
          </div>
          <button
            onClick={onToggleAddForm}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Claim</span>
          </button>
        </div>
      </div>

      {/* Add Claim Form */}
      {showAddForm && (
        <AddClaimForm
          onSubmit={onAddClaim}
          onCancel={onToggleAddForm}
          loading={loading}
        />
      )}

      {/* Claims List */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Claims</h3>
        
        {loading && claims.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
            <span className="ml-2 text-gray-600">Loading claims...</span>
          </div>
        ) : claims.length === 0 ? (
          <div className="text-center py-8">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No identity claims yet</p>
            <p className="text-sm text-gray-500">Add your first claim to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {claims.map(claim => (
              <ClaimItem key={claim.id} claim={claim} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Verification Result Item Component
const VerificationResultItem = ({ result, verifyAddress }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-sm font-medium">
              {result.type}
            </span>
            {result.verification.isValid ? (
              <span className="flex items-center text-green-600 text-sm">
                <Check className="w-4 h-4 mr-1" />
                Valid
              </span>
            ) : (
              <span className="flex items-center text-red-600 text-sm">
                <X className="w-4 h-4 mr-1" />
                Invalid
              </span>
            )}
          </div>
          <p className="text-gray-900 mt-1">{result.data}</p>
          <p className="text-sm text-gray-500">
            Claimed {formatTimestamp(result.timestamp)} • 
            Verified by: {formatAddress(result.verification.issuer)}
          </p>
        </div>
      </div>
    </div>
  );
};

// Identity Verification Component
const IdentityVerification = ({ onVerify, loading, verifyResults, verifyAddress, onAddressChange }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Verify Identity</h2>
        <p className="text-gray-600 mb-6">
          Enter an Ethereum address to verify their public identity claims
        </p>
        
        <div className="flex space-x-3">
          <input
            type="text"
            value={verifyAddress}
            onChange={(e) => onAddressChange(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="0x742d35Cc6634C0532925a3b8D8c4532E69E7b8FD"
          />
          <button
            onClick={onVerify}
            disabled={loading || !verifyAddress}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                <span>Verify</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Verification Results */}
      {verifyResults.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Results</h3>
          <p className="text-sm text-gray-600 mb-4">
            Address: {formatAddress(verifyAddress)}
          </p>
          
          <div className="space-y-3">
            {verifyResults.map(result => (
              <VerificationResultItem 
                key={result.id} 
                result={result} 
                verifyAddress={verifyAddress}
              />
            ))}
          </div>
        </div>
      )}

      {verifyAddress && verifyResults.length === 0 && !loading && (
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
          <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No public claims found for this address</p>
          <p className="text-sm text-gray-500">They may not have any claims or all claims are private</p>
        </div>
      )}
    </div>
  );
};

// Main Basic Identity Component
const BasicIdentity = () => {
  const { isConnected, account, connectWallet, addClaim, verifyClaim, getClaims } = useContract();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [verifyAddress, setVerifyAddress] = useState('');
  const [verifyResults, setVerifyResults] = useState([]);
  const [activeTab, setActiveTab] = useState('my-identity');

  useEffect(() => {
    if (isConnected && account) {
      loadClaims();
    }
  }, [isConnected, account]);

  const loadClaims = async () => {
    setLoading(true);
    try {
      const userClaims = await getClaims(account);
      setClaims(userClaims);
    } catch (error) {
      console.error('Error loading claims:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClaim = async (newClaim) => {
    setLoading(true);
    try {
      const tx = await addClaim(newClaim.type, newClaim.data, newClaim.isPrivate);
      
      const newClaimObj = {
        id: claims.length + 1,
        type: newClaim.type,
        data: newClaim.data,
        isPrivate: newClaim.isPrivate,
        timestamp: Date.now(),
        verified: false,
        issuer: 'self'
      };
      
      setClaims([newClaimObj, ...claims]);
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding claim:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyIdentity = async () => {
    if (!verifyAddress) return;
    
    setLoading(true);
    setVerifyResults([]);
    
    try {
      const addressClaims = await getClaims(verifyAddress);
      const results = [];
      
      for (let claim of addressClaims.filter(c => !c.isPrivate)) {
        const verification = await verifyClaim(verifyAddress, claim.id);
        results.push({
          ...claim,
          verification
        });
      }
      
      setVerifyResults(results);
    } catch (error) {
      console.error('Error verifying identity:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return <WalletConnection onConnect={connectWallet} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        <Header account={account} />
        <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
        
        {activeTab === 'my-identity' && (
          <ClaimsList
            claims={claims}
            loading={loading}
            onAddClaim={handleAddClaim}
            showAddForm={showAddForm}
            onToggleAddForm={() => setShowAddForm(!showAddForm)}
          />
        )}

        {activeTab === 'verify' && (
          <IdentityVerification
            onVerify={handleVerifyIdentity}
            loading={loading}
            verifyResults={verifyResults}
            verifyAddress={verifyAddress}
            onAddressChange={setVerifyAddress}
          />
        )}
      </div>
    </div>
  );
};

export default BasicIdentity;