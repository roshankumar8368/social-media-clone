import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const navigate = useNavigate();

    // 🌟 UI States
    const [step, setStep] = useState(1); // Step 1: Register, Step 2: OTP Verification
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);

    // 🌟 Form Data States
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false
    });
    const [otp, setOtp] = useState(''); // Separate state just for the OTP code

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // -------------------------------------------------------------------
    // STEP 1: Send Registration to Spring Boot
    // -------------------------------------------------------------------
    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Frontend Validation
        if (formData.password !== formData.confirmPassword) {
            return setError("Passwords do not match!");
        }
        if (formData.password.length < 6) {
            return setError("Password must be at least 6 characters.");
        }
        if (!formData.acceptTerms) {
            return setError("You must accept the Terms of Service.");
        }

        setLoading(true);

        try {
            // 🌟 Make the actual API call to your Java Server
            const response = await axios.post('http://localhost:8080/api/users/register', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            // If successful, show the OTP screen!
            setSuccessMsg(response.data); // "Registration successful. Please check your email..."
            setStep(2);

        } catch (err) {
            // Display whatever error message the Java server sends back (e.g., "Email already exists")
            setError(err.response?.data || "Server error. Please ensure the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    // -------------------------------------------------------------------
    // STEP 2: Send OTP to Spring Boot
    // -------------------------------------------------------------------
    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 🌟 Send the code to your Java verification endpoint
            const response = await axios.post('http://localhost:8080/api/users/verify', {
                email: formData.email,
                otp: otp
            });

            setSuccessMsg(response.data); // "Email verified successfully!"

            // Redirect to Login page after 2 seconds so they can read the success message
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            setError(err.response?.data || "Invalid Verification Code.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#12141a', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '60px', color: 'white' }}>

            <h1 style={{ fontSize: '2.5rem', fontWeight: '400', color: '#ccc', marginBottom: '30px' }}>
                {step === 1 ? 'Registration' : 'Verify Your Email'}
            </h1>

            <div style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '15px' }}>

                {/* Display Messages */}
                {error && <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '10px', borderRadius: '4px', textAlign: 'center', border: '1px solid #ef4444' }}>{error}</div>}
                {successMsg && <div style={{ color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '4px', textAlign: 'center', border: '1px solid #10b981' }}>{successMsg}</div>}

                {/* =========================================================
                                STEP 1: REGISTRATION UI
                    ========================================================= */}
                {step === 1 && (
                    <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input
                            type="email" name="email" placeholder="Email address" required
                            value={formData.email} onChange={handleChange}
                            style={inputStyle}
                        />
                        <div>
                            <input
                                type="text" name="username" placeholder="Username" required maxLength="16"
                                value={formData.username} onChange={handleChange}
                                style={inputStyle}
                            />
                            <div style={{ color: '#888', fontSize: '0.8rem', marginTop: '5px' }}>Maximum of 16 characters</div>
                        </div>
                        <div>
                            <input
                                type="password" name="password" placeholder="Password" required
                                value={formData.password} onChange={handleChange}
                                style={inputStyle}
                            />
                            <div style={{ color: '#888', fontSize: '0.8rem', marginTop: '5px' }}>Minimum of 6 characters</div>
                        </div>
                        <input
                            type="password" name="confirmPassword" placeholder="Password Confirmation" required
                            value={formData.confirmPassword} onChange={handleChange}
                            style={inputStyle}
                        />

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                            <input
                                type="checkbox" name="acceptTerms" id="terms"
                                checked={formData.acceptTerms} onChange={handleChange}
                                style={{ cursor: 'pointer', width: '16px', height: '16px', accentColor: '#db2756' }}
                            />
                            <label htmlFor="terms" style={{ color: '#ccc', fontSize: '0.9rem', cursor: 'pointer' }}>
                                I accept the <span style={{ color: 'white' }}>Terms of Service</span> and <span style={{ color: 'white' }}>Privacy Policy</span>
                            </label>
                        </div>

                        <button type="submit" disabled={loading} style={{ ...buttonStyle, opacity: loading ? 0.7 : 1 }}>
                            {loading ? 'Creating Account...' : 'Register'}
                        </button>

                        <div style={{ textAlign: 'center', marginTop: '15px', color: '#ccc', fontSize: '0.9rem' }}>
                            <div>Already have an account? <Link to="/login" style={{ color: '#db2756', textDecoration: 'none' }}>Log in</Link></div>
                        </div>
                    </form>
                )}

                {/* =========================================================
                                STEP 2: OTP VERIFICATION UI
                    ========================================================= */}
                {step === 2 && (
                    <form onSubmit={handleOtpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', backgroundColor: '#181b22', padding: '30px', borderRadius: '8px', border: '1px solid #2c323d' }}>
                        <p style={{ textAlign: 'center', color: '#ccc', margin: '0 0 15px 0' }}>
                            We sent a 6-digit code to <strong>{formData.email}</strong>. Please enter it below to verify your account.
                        </p>

                        <input
                            type="text" placeholder="------" required maxLength="6"
                            value={otp} onChange={(e) => setOtp(e.target.value)}
                            style={{ ...inputStyle, textAlign: 'center', fontSize: '2rem', letterSpacing: '10px', fontWeight: 'bold' }}
                        />

                        <button type="submit" disabled={loading} style={{ ...buttonStyle, opacity: loading ? 0.7 : 1 }}>
                            {loading ? 'Verifying...' : 'Verify Code'}
                        </button>
                    </form>
                )}

            </div>
        </div>
    );
};

// Reusable styles to keep the code clean
const inputStyle = {
    width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #2c323d',
    backgroundColor: '#181b22', color: 'white', fontSize: '1rem', outline: 'none'
};

const buttonStyle = {
    marginTop: '10px', width: '100%', padding: '14px', backgroundColor: '#db2756',
    color: 'white', border: 'none', borderRadius: '4px', fontSize: '1.1rem',
    fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s'
};

export default Register;