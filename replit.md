# CryptoVault - Secure File Encryption Web Application

## Overview
CryptoVault is a professional file encryption and decryption web application with a futuristic neon cyber design. The application provides multiple encryption algorithms including AES-GCM, XOR cipher, and Caesar cipher, with server-side processing for optimal security and performance.

## Current State (November 10, 2025)
The application is fully functional with:
- Futuristic dark theme with cyan and purple neon gradients
- Orbitron font for the logo with glowing effects
- Multiple encryption methods (AES-GCM 256-bit, XOR, Caesar)
- Server-side encryption/decryption
- Drag-and-drop file upload
- Live progress animations
- Automatic encrypted file downloads

## Recent Changes

### Backend Implementation (November 10, 2025)
- Moved encryption logic from client-side to server-side
- Implemented three encryption methods:
  - **AES-GCM**: Military-grade 256-bit encryption with PBKDF2 key derivation
  - **XOR Cipher**: Fast password-based XOR encryption
  - **Caesar Cipher**: Classic shift cipher with configurable rotation (1-255)
- Created RESTful API endpoints for file encryption/decryption
- Added file upload handling with Multer
- Implemented secure buffer-based encryption processing

### Frontend Features
- Encryption method selector (dropdown)
- Password input for all methods
- Caesar shift input (1-255) for Caesar cipher
- File upload zone with drag-and-drop support
- Progress bar with percentage display
- Encrypted file automatic download
- Method-specific descriptions and guidance

## Project Architecture

### Stack
- **Frontend**: React + TypeScript + Tailwind CSS + Wouter
- **Backend**: Node.js + Express + TypeScript
- **Encryption**: Native Node.js crypto module
- **File Handling**: Multer for multipart form data

### File Structure
```
client/
  src/
    components/
      Logo.tsx - Orbitron logo with neon glow
      FileUploadZone.tsx - Drag-and-drop file upload
      ProgressBar.tsx - Animated progress indicator
    pages/
      Home.tsx - Main application page
server/
  encryption.ts - Encryption algorithms implementation
  routes.ts - API endpoints for encrypt/decrypt
shared/
  schema.ts - Zod validation schemas
```

### Design System
- **Colors**: 
  - Primary (Cyan): `hsl(188 100% 50%)`
  - Secondary (Purple): `hsl(280 85% 55%)`
  - Accent (Blue): `hsl(217 91% 60%)`
  - Background: Dark slate/navy (`hsl(240 20% 6%)`)
- **Typography**:
  - Logo/Headings: Orbitron (futuristic tech font)
  - Body: Inter (clean sans-serif)
- **Effects**:
  - Neon glow on logo and buttons
  - Animated progress pulse
  - Box glow effects on interactive elements
  - Gradient backgrounds

## Encryption Methods

### AES-GCM (Advanced Encryption Standard - Galois/Counter Mode)
- 256-bit encryption
- PBKDF2 key derivation (100,000 iterations)
- Authenticated encryption with integrity checking
- Random salt and IV for each encryption
- Military-grade security standard

### XOR Cipher
- Fast symmetric encryption
- Password-based key stream
- Suitable for quick encryption needs
- Same operation for encrypt/decrypt

### Caesar Cipher
- Classic substitution cipher
- Configurable shift value (1-255)
- Byte-level rotation
- Educational/lightweight encryption

## API Endpoints

### POST /api/encrypt
Encrypts a file using the specified method.

**Request**:
- Multipart form data
- `file`: File to encrypt
- `data`: JSON object with:
  - `method`: "aes-gcm" | "xor" | "caesar"
  - `password`: string
  - `caesarShift`: number (required for Caesar)

**Response**: Binary encrypted file

### POST /api/decrypt
Decrypts an encrypted file.

**Request**:
- Multipart form data
- `file`: Encrypted file
- `data`: JSON object with same structure as encrypt

**Response**: Binary decrypted file

## User Preferences
- Prefers futuristic cyber aesthetic with neon effects
- Wants multiple encryption options
- Backend processing for security
- Professional UI with smooth animations

## Future Enhancements
- Time-lock encryption (scheduled unlock time)
- Double encryption (multiple passwords)
- Checksum verification for integrity
- Secure file deletion
- Batch file encryption
- Encryption history/metadata storage
