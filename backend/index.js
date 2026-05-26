const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all routes so our frontend can connect
app.use(cors());

// Parse JSON request bodies with an increased limit to accommodate base64 files
app.use(express.json({ limit: '10mb' }));

// Helper function to check if a number is prime
function isPrime(num) {
  if (num <= 1 || !Number.isInteger(num)) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

// Helper to validate and parse base64 file data
function parseBase64File(fileB64) {
  if (!fileB64 || typeof fileB64 !== 'string') {
    return {
      file_valid: false,
      file_mime_type: null,
      file_size_kb: null
    };
  }

  try {
    let mimeType = 'application/octet-stream';
    let base64Data = fileB64;

    // Check if the string matches the data URL pattern: data:<mime_type>;base64,<data>
    const matches = fileB64.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
    if (matches) {
      mimeType = matches[1];
      base64Data = matches[2];
    } else {
      // If it's a raw base64 string, check if it contains valid base64 characters
      const base64Regex = /^[A-Za-z0-9+/=\s]+$/;
      if (!base64Regex.test(fileB64)) {
        return {
          file_valid: false,
          file_mime_type: null,
          file_size_kb: null
        };
      }
    }

    // Decode base64 to buffer
    const buffer = Buffer.from(base64Data, 'base64');
    if (buffer.length === 0) {
      return {
        file_valid: false,
        file_mime_type: null,
        file_size_kb: null
      };
    }

    // If it was a raw base64 string, try to infer the MIME type from magic bytes
    if (!matches) {
      if (buffer.length >= 4) {
        const hex = buffer.toString('hex', 0, 4).toUpperCase();
        if (hex.startsWith('89504E47')) {
          mimeType = 'image/png';
        } else if (hex.startsWith('FFD8FF')) {
          mimeType = 'image/jpeg';
        } else if (hex.startsWith('47494638')) {
          mimeType = 'image/gif';
        } else if (hex.startsWith('25504446')) {
          mimeType = 'application/pdf';
        }
      }
    }

    const fileSizeKb = (buffer.length / 1024).toFixed(2);

    return {
      file_valid: true,
      file_mime_type: mimeType,
      file_size_kb: fileSizeKb
    };
  } catch (err) {
    return {
      file_valid: false,
      file_mime_type: null,
      file_size_kb: null
    };
  }
}

// GET Route: returns a hardcoded operation code
app.get('/bfhl', (req, res) => {
  try {
    return res.status(200).json({
      operation_code: 1
    });
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: error.message
    });
  }
});

// POST Route: processes input data and file
app.post('/bfhl', (req, res) => {
  try {
    const { data, file_b64 } = req.body;

    // Validate that 'data' is provided and is an array
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "'data' parameter must be an array of strings."
      });
    }

    const numbers = [];
    const alphabets = [];
    const lowercaseAlphabets = [];
    let isPrimeFound = false;

    // Separate numbers and alphabets, check for primes
    for (const item of data) {
      const itemStr = String(item).trim();
      if (!itemStr) continue;

      // Check if it is a number
      if (/^-?\d+$/.test(itemStr)) {
        numbers.push(itemStr);
        const numVal = parseInt(itemStr, 10);
        if (isPrime(numVal)) {
          isPrimeFound = true;
        }
      } 
      // Check if it is a single alphabet character
      else if (/^[A-Za-z]$/.test(itemStr)) {
        alphabets.push(itemStr);
        if (/^[a-z]$/.test(itemStr)) {
          lowercaseAlphabets.push(itemStr);
        }
      }
    }

    // Find the highest lowercase alphabet
    let highestLowercaseAlphabet = [];
    if (lowercaseAlphabets.length > 0) {
      // Find the character with the maximum ASCII code/alphabetical position
      const highest = lowercaseAlphabets.reduce((max, char) => char > max ? char : max, lowercaseAlphabets[0]);
      highestLowercaseAlphabet = [highest];
    }

    // Process file validation
    const fileResult = parseBase64File(file_b64);

    // Build the final response JSON
    const response = {
      is_success: true,
      user_id: "shalini_bhadouriya_23032008",
      email: "shalinibhadouriya230308@acropolis.in",
      roll_number: "0827RL231058",
      numbers: numbers,
      alphabets: alphabets,
      highest_lowercase_alphabet: highestLowercaseAlphabet,
      is_prime_found: isPrimeFound,
      file_valid: fileResult.file_valid,
      file_mime_type: fileResult.file_mime_type,
      file_size_kb: fileResult.file_size_kb
    };

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: "Internal server error: " + error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
