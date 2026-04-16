/**
 * Google Apps Script API Service
 * Handles all communications with the GAS Web App Backend
 * 
 * Supported Actions:
 * - login: Login User
 * - forgot_password: Send OTP to email
 * - verify_otp: Verify 4-digit OTP
 * - update_password: Reset/Update password
 * - activate_license: License activation via dedicated page
 * - checkout: Save order data
 */

const GAS_URL = 'https://script.google.com/macros/s/AKfycbzh3mvPYzyY4qvn2PvzxA-WsjeV1ukd4Eim_h9EuG0r9TCMe_7wdYB1mIu5dgkkdeo-/exec';

/**
 * Tier Mapping
 * Maps frontend tier names to backend tier names
 * Frontend uses: 'standard', 'pro'
 * Backend expects: 'Standard', 'Pro'
 */
const mapTier = (tier) => {
    const tierMap = {
        'standard': 'Standard',
        'pro': 'Pro',
        // Fallback for legacy
        'basic': 'Basic'
    };
    return tierMap[tier?.toLowerCase()] || tier;
};

/**
 * Main API Call Function
 * Uses redirect: 'follow' to handle GAS redirects and get JSON response
 * 
 * @param {string} action - The action to perform
 * @param {object} payload - The data to send with the request
 * @returns {Promise<object>} - The response from GAS
 */
export const callGasApi = async (action, payload = {}) => {
    try {
        // Map tier if present in payload
        const mappedPayload = { ...payload };
        if (mappedPayload.tier) {
            mappedPayload.tier = mapTier(mappedPayload.tier);
        }

        const requestBody = {
            action,
            ...mappedPayload
        };


        // GAS requires text/plain or application/x-www-form-urlencoded for CORS
        // Using redirect: 'follow' to handle GAS automatic redirects
        const response = await fetch(GAS_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(requestBody),
            redirect: 'follow'
        });

        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Try to parse as JSON
        let data;
        const responseText = await response.text();

        try {
            data = JSON.parse(responseText);
        } catch (parseError) {
            // If not JSON, wrap in object
            console.warn('[GAS API] Response is not JSON:', responseText);
            data = {
                status: responseText.toLowerCase().includes('success') ? 'success' : 'error',
                message: responseText
            };
        }


        return data;
    } catch (error) {
        console.error('[GAS API] Error:', error);

        // Return error object for consistent handling
        return {
            status: 'error',
            message: 'Gagal terhubung ke server. Pastikan koneksi internet stabil.',
            error: error.message
        };
    }
};

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

/**
 * Login with email and password
 * Action: 'login'
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<object>}
 */
export const login = async (email, password) => {
    return callGasApi('login', {
        email,
        password
    });
};

/**
 * Forgot Password - Request OTP
 * Action: 'forgot_password'
 * @param {string} email - User's email
 * @returns {Promise<object>}
 */
export const forgotPassword = async (email) => {
    return callGasApi('forgot_password', { email });
};

/**
 * Verify OTP Code
 * Action: 'verify_otp'
 * @param {string} email - User's email
 * @param {string} otp - 4-digit OTP code
 * @returns {Promise<object>}
 */
export const verifyOtp = async (email, otp) => {
    return callGasApi('verify_otp', {
        email,
        otp: String(otp) // Ensure it's a string
    });
};

/**
 * Update/Reset Password
 * Action: 'update_password'
 * @param {string} email - User's email
 * @param {string} newPassword - New password
 * @returns {Promise<object>}
 */
export const updatePassword = async (email, newPassword) => {
    return callGasApi('update_password', {
        email,
        password: newPassword
    });
};

// ============================================
// LICENSE FUNCTIONS
// ============================================

/**
 * Activate License
 * Action: 'activate_license'
 * @param {string} email - User's email
 * @param {string} licenseKey - License key code
 * @returns {Promise<object>}
 */
export const activateLicense = async (email, licenseKey) => {
    return callGasApi('activate_license', {
        email,
        license_key: licenseKey
    });
};

/**
 * Check License Status
 * Action: 'check_license' (if supported)
 * @param {string} email - User's email
 * @param {string} licenseKey - License key
 * @returns {Promise<object>}
 */
export const checkLicense = async (email, licenseKey) => {
    return callGasApi('check_license', {
        email,
        license_key: licenseKey
    });
};

// ============================================
// CHECKOUT FUNCTIONS
// ============================================

/**
 * Save Checkout/Order Data
 * Action: 'checkout'
 * @param {object} orderData - Order details (nama, email, hp, tier)
 * @returns {Promise<object>}
 */
export const checkout = async (orderData) => {
    return callGasApi('checkout', {
        nama: orderData.nama,
        email: orderData.email,
        hp: orderData.hp,
        tier: orderData.tier,
        timestamp: new Date().toISOString()
    });
};

// ============================================
// UTILITY EXPORTS
// ============================================

export default {
    callGasApi,
    mapTier,
    // Auth
    login,
    forgotPassword,
    verifyOtp,
    updatePassword,
    // License
    activateLicense,
    checkLicense,
    // Checkout
    checkout
};
