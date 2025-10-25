// registration.js

// Simulated OTP for demo purposes
let generatedOTP = null;
let otpTimeout = null;

// Function to generate a random 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Function to send OTP (simulated)
function sendOTP() {
    const phoneInput = document.getElementById('phone');
    const phone = phoneInput.value.replace(/\D/g, ''); // Remove non-digits

    if (phone.length < 10) {
        alert('Please enter a valid 10-digit phone number.');
        return;
    }

    // Simulate sending OTP
    generatedOTP = generateOTP();
    console.log('Generated OTP:', generatedOTP); // For demo, log to console

    // Show OTP section
    const otpSection = document.getElementById('otpSection');
    otpSection.style.display = 'block';

    // Hide send OTP button after sending
    const sendOtpBtn = document.querySelector('.send-otp-btn');
    sendOtpBtn.textContent = 'OTP Sent';
    sendOtpBtn.disabled = true;

    // Auto-hide OTP section after 2 minutes (120 seconds)
    otpTimeout = setTimeout(() => {
        otpSection.style.display = 'none';
        sendOtpBtn.textContent = 'Send OTP';
        sendOtpBtn.disabled = false;
        generatedOTP = null;
        document.getElementById('otp').value = '';
    }, 120000);

    alert('OTP sent to your phone number. Please enter it below.');
}

// Function to verify OTP
function verifyOTP() {
    const otpInput = document.getElementById('otp');
    const enteredOTP = otpInput.value;

    if (enteredOTP.length !== 6 || !/^\d{6}$/.test(enteredOTP)) {
        alert('Please enter a valid 6-digit OTP.');
        return false;
    }

    if (enteredOTP === generatedOTP) {
        clearTimeout(otpTimeout);
        alert('OTP verified successfully!');
        otpInput.disabled = true;
        document.querySelector('.send-otp-btn').style.display = 'none';
        return true;
    } else {
        alert('Invalid OTP. Please try again.');
        otpInput.value = '';
        return false;
    }
}

// Listen for OTP input changes (e.g., on blur or enter)
document.addEventListener('DOMContentLoaded', function () {
    const otpInput = document.getElementById('otp');
    if (otpInput) {
        otpInput.addEventListener('blur', verifyOTP);
        otpInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                verifyOTP();
            }
        });
    }

    // Form submission handler
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Basic validation
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const aadhar = document.getElementById('aadhar').value.replace(/\D/g, '');
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const phone = document.getElementById('phone').value.replace(/\D/g, '');
        const gender = document.querySelector('input[name="gender"]:checked');

        if (!firstName || !lastName || !email || aadhar.length !== 12 || !password || password !== confirmPassword || phone.length < 10 || !gender) {
            alert('Please fill all fields correctly. Passwords must match.');
            return;
        }

        // Check if OTP is verified (input disabled)
        if (!otpInput.disabled) {
            alert('Please verify OTP first.');
            return;
        }

        // Simulate form submission
        const formData = {
            firstName,
            lastName,
            email,
            gender: gender.value,
            aadhar,
            phone,
            password
        };

        console.log('Form submitted:', formData);
        alert('Account created successfully! (Demo)');
        form.reset();
        otpSection.style.display = 'none';
        document.querySelector('.send-otp-btn').style.display = 'inline-block';
        document.querySelector('.send-otp-btn').textContent = 'Send OTP';
        document.querySelector('.send-otp-btn').disabled = false;
        otpInput.disabled = false;
        otpInput.value = '';
        generatedOTP = null;
        submitBtn.disabled = true; // Re-disable for new submission
    });

    // Enable submit button on input changes (basic check)
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('input', checkFormValidity);
    });

    function checkFormValidity() {
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
            }
        });
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (password && confirmPassword && password !== confirmPassword) {
            isValid = false;
        }
        const otpInput = document.getElementById('otp');
        if (otpInput && otpInput.style.display !== 'none' && !otpInput.disabled) {
            isValid = false;
        }
        submitBtn.disabled = !isValid;
    }
});