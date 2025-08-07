# Basic Identity dApp

A decentralized identity management system built on Base Sepolia that allows users to store, manage, and verify identity claims on the blockchain. Users have full control over their identity data with options for private claims and public verification.

## Features

### Core Functionality
- **Identity Claims Management**: Store various types of identity information on-chain
- **Privacy Controls**: Choose which claims are public or private
- **Verification System**: Verify other users' public identity claims
- **Self-Sovereign**: Users maintain full control over their identity data
- **Decentralized**: No central authority controls identity information

### Identity Claim Types
- Personal Information (Name, Age, Location)
- Contact Details (Email, Phone)
- Professional (Education, Employment, Certification)
- Social Media handles
- Custom claim types

### Privacy Features
- **Public Claims**: Visible during verification by others
- **Private Claims**: Stored on-chain but not accessible for verification
- **Selective Disclosure**: Choose what information to make public
- **Issuer Tracking**: Track who issued each claim

## Smart Contract Features

### Identity Storage
```solidity
struct IdentityClaim {
    uint256 id;
    string claimType;
    string claimData;
    bool isPrivate;
    uint256 timestamp;
    address issuer;
    bool verified;
}
```

### Key Functions
- `addClaim(string type, string data, bool private)`: Add new identity claim
- `getClaims(address user)`: Retrieve user's public claims
- `verifyClaim(address user, uint256 claimId)`: Verify specific claim
- `updateClaimPrivacy(uint256 claimId, bool private)`: Update claim privacy
- `revokeClaim(uint256 claimId)`: Remove identity claim

### Access Control
- Users can only modify their own claims
- Private claims are only accessible by the owner
- Verification only works on public claims
- Emergency functions for claim recovery

## Frontend Components

### Main Interface (`BasicIdentity.jsx`)
```jsx
// Core identity management component
// Handles wallet connection and claim management
// Provides tabbed interface for different functions
```

### My Identity Tab
- View all personal identity claims
- Add new claims with privacy settings
- Manage existing claims
- Track verification status

### Verify Others Tab  
- Enter addresses to verify identities
- View public claims and verification status
- Check claim validity and issuer information
- Privacy-respectful verification process

## Technical Implementation

### Blockchain Integration
- **Network**: Base Sepolia testnet
- **Wallet**: MetaMask integration via wagmi/RainbowKit
- **State Management**: React hooks for UI state
- **Contract Interaction**: ethers.js for blockchain calls

### UI/UX Design
- **Framework**: React 18 with functional components
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React for consistent iconography
- **Theme**: Modern gradient design with indigo/purple palette

### Data Flow
1. User connects wallet to authenticate
2. Claims are stored on-chain with privacy flags
3. Public claims can be verified by others
4. Real-time updates reflect blockchain state
5. Error handling for failed transactions

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- MetaMask browser extension
- Base Sepolia testnet ETH

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd basic-identity

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Configuration
```env
NEXT_PUBLIC_CHAIN_ID=84532
NEXT_PUBLIC_RPC_URL=https://sepolia.base.org
NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address
```

### Smart Contract Deployment
```bash
# Install Hardhat dependencies
npm install --save-dev hardhat @nomiclabs/hardhat-ethers

# Deploy to Base Sepolia
npx hardhat run scripts/deploy.js --network base-sepolia

# Verify contract
npx hardhat verify CONTRACT_ADDRESS --network base-sepolia
```

### Running the Application
```bash
# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## Usage Guide

### Adding Identity Claims
1. Connect your MetaMask wallet
2. Go to "My Identity" tab
3. Click "Add Claim" button
4. Select claim type and enter data
5. Choose privacy setting (public/private)
6. Confirm blockchain transaction

### Verifying Others
1. Go to "Verify Others" tab  
2. Enter the Ethereum address to verify
3. Click "Verify" to fetch public claims
4. Review claim validity and verification status
5. Check issuer information for each claim

### Managing Privacy
- **Public Claims**: Visible to anyone who verifies your address
- **Private Claims**: Only visible to you in your interface
- **Update Privacy**: Claims can be made private/public after creation
- **Revocation**: Claims can be permanently removed

## Security Considerations

### Smart Contract Security
- Claims are tied to wallet addresses for authentication
- Private claims use access control modifiers
- Reentrancy protection on state-changing functions
- Input validation for all user-provided data

### Privacy Protection
- Private claims are not exposed in public functions
- Verification only shows public claims
- No personal data is stored in contract events
- Users control their own data disclosure

### Best Practices
- Regularly audit claim accuracy
- Be selective about public claims
- Use strong wallet security
- Verify issuer authenticity for important claims

## Testing

### Unit Tests
```bash
# Run smart contract tests
npx hardhat test

# Run frontend component tests
npm run test
```

### Integration Testing
- Test wallet connection flows
- Verify claim addition and retrieval
- Test privacy settings functionality
- Validate verification processes

## Deployment

### Frontend Deployment
```bash
# Build optimized production bundle
npm run build

# Deploy to Vercel
vercel deploy

# Or deploy to Netlify
netlify deploy --prod --dir=build
```

### Contract Verification
- Verify on BaseScan for transparency
- Publish source code for audit
- Document all contract functions
- Maintain upgrade documentation if using proxies

## Future Enhancements

### Advanced Features
- **Third-party Verification**: Allow trusted entities to verify claims
- **Credential Standards**: Implement W3C Verifiable Credentials
- **Reputation System**: Build reputation based on verified claims
- **Integration APIs**: Connect with existing identity providers

### Technical Improvements
- **IPFS Integration**: Store larger claim data off-chain
- **Zero-Knowledge Proofs**: Prove claims without revealing data
- **Multi-chain Support**: Deploy across multiple networks
- **Mobile App**: Native mobile application

### User Experience
- **Claim Templates**: Pre-built claim types for common uses
- **Bulk Operations**: Add/manage multiple claims at once  
- **Export/Import**: Backup and restore identity data
- **Social Features**: Share verified credentials

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Create Pull Request

### Development Guidelines
- Follow React best practices
- Write comprehensive tests
- Use TypeScript for type safety
- Follow Solidity style guidelines
- Document all functions and components

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Resources

### Documentation
- [Base Network Docs](https://docs.base.org)
- [Solidity Documentation](https://docs.soliditylang.org)
- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Tools & Services
- [Base Sepolia Faucet](https://bridge.base.org)
- [BaseScan Testnet](https://sepolia.basescan.org)
- [MetaMask](https://metamask.io)
- [Hardhat](https://hardhat.org)

---

**Note**: This is a testnet application for educational purposes. Do not use with real personal information or mainnet funds.