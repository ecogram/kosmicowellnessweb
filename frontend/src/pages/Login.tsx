import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { identifyInHubSpot } from '../lib/hubspot';
import { Contact, ArrowLeft, ShieldCheck, Sparkles, Lock, User } from 'lucide-react';
import { SEO } from '../components/SEO';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyingModal, setIsVerifyingModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const searchParams = new URLSearchParams(location.search);
  const from = location.state?.from?.pathname || searchParams.get('redirect') || '/';

  // 30-Second Countdown timer
  useEffect(() => {
    let interval: any;
    if (step === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  const formatTimer = (seconds: number) => {
    const s = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `00:${s}`;
  };

  const handleIdentifierChange = (val: string) => {
    const isPureDigitsOrPhone = /^[0-9+\s-]*$/.test(val);
    if (isPureDigitsOrPhone) {
      setIdentifier(val);
      if (errorMessage) setErrorMessage(null);
    } else {
      const lower = val.toLowerCase().replace(/\s/g, '');
      setIdentifier(lower);
      if (/[A-Z]/.test(val)) {
        setErrorMessage('Capital letters in email are automatically converted to lowercase.');
      } else if (errorMessage?.includes('Capital letters')) {
        setErrorMessage(null);
      }
    }
  };

  // Handle Send OTP (initial)
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = identifier.trim();
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    const digits = clean.replace(/[^0-9]/g, '');

    if (!clean) {
      setErrorMessage('Please enter your email or phone number');
      return;
    }

    if (emailRegex.test(clean)) {
      setAuthMethod('email');
      const cleanEmail = clean.toLowerCase();
      try {
        setIsLoading(true);
        setErrorMessage(null);
        await api.post('/auth/login', { email: cleanEmail });

        setEmail(cleanEmail);
        setStep('otp');
        setResendTimer(30);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);

        setTimeout(() => {
          otpInputRefs.current[0]?.focus();
        }, 150);
      } catch (error: any) {
        const msg = error.response?.data?.message || 'Failed to send OTP. Please check your email and try again.';
        setErrorMessage(msg);
      } finally {
        setIsLoading(false);
      }
    } else if (digits.length >= 10 && digits.length <= 13) {
      setAuthMethod('phone');
      const cleanPhone = digits.slice(-10);
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const cleanName = fullName.trim();
        await api.post('/auth/login', {
          ...(cleanName ? { fullName: cleanName } : {}),
          phoneNumber: cleanPhone,
          type: 'auto',
        });

        setEmail(cleanPhone);
        setStep('otp');
        setResendTimer(30);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);

        setTimeout(() => {
          otpInputRefs.current[0]?.focus();
        }, 150);
      } catch (error: any) {
        const msg = error.response?.data?.message || 'Failed to send SMS OTP. Please check your phone number and try again.';
        setErrorMessage(msg);
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrorMessage('Please enter a valid email address (e.g. name@domain.com) or 10-digit mobile number');
    }
  };

  // Handle Resend OTP — uses /api/auth/resend-otp per API docs
  const handleResendOtp = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      if (authMethod === 'phone') {
        const cleanPhone = identifier.replace(/[^0-9]/g, '').slice(-10);
        await api.post('/auth/resend-otp', { phoneNumber: cleanPhone, purpose: 'auto' });
      } else {
        const cleanEmail = email.trim().toLowerCase();
        await api.post('/auth/resend-otp', { email: cleanEmail, purpose: 'login' });
      }
      setResendTimer(30);
      setCanResend(false);
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Failed to resend OTP. Please try again.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP digit input
  const handleOtpChange = (index: number, value: string) => {
    const cleanedValue = value.replace(/\D/g, '');
    if (!cleanedValue && value !== '') return;

    const newOtp = [...otp];

    if (cleanedValue.length > 1) {
      const digits = cleanedValue.slice(0, 6).split('');
      for (let i = 0; i < 6; i++) {
        newOtp[i] = digits[i] || '';
      }
      setOtp(newOtp);
      const nextFocus = Math.min(digits.length, 5);
      otpInputRefs.current[nextFocus]?.focus();

      if (digits.length === 6) {
        verifyOtpCode(newOtp.join(''));
      }
      return;
    }

    newOtp[index] = cleanedValue;
    setOtp(newOtp);

    if (cleanedValue && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }

    if (cleanedValue && index === 5 && newOtp.every((d) => d !== '')) {
      verifyOtpCode(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, idx) => {
      if (idx < 6) newOtp[idx] = char;
    });
    setOtp(newOtp);

    if (pastedData.length === 6) {
      verifyOtpCode(pastedData);
    } else {
      otpInputRefs.current[pastedData.length]?.focus();
    }
  };

  // Verify OTP
  const verifyOtpCode = async (otpString: string) => {
    if (otpString.length !== 6) {
      setErrorMessage('Please enter the complete 6-digit code');
      return;
    }

    try {
      setIsVerifyingModal(true);
      setErrorMessage(null);
      const cleanName = fullName.trim();
      const payload: any = {
        otp: otpString,
        ...(cleanName ? { fullName: cleanName } : {}),
      };
      if (authMethod === 'phone') {
        payload.phoneNumber = identifier.replace(/[^0-9]/g, '').slice(-10);
      } else {
        payload.email = email.trim().toLowerCase();
      }

      const response = await api.post('/auth/login-verify', payload);

      const resData = response.data?.data || response.data || {};
      const resolvedName = resData?.user?.name || resData?.name || resData?.fullName || cleanName;
      let userObj = resData?.user
        ? {
            ...resData.user,
            ...(resolvedName && (!resData.user.name || resData.user.name === 'User') ? { name: resolvedName } : {}),
          }
        : {
            ...resData,
            ...(resolvedName ? { name: resolvedName } : {}),
          };
      const authToken = resData?.accessToken || resData?.token || response.data?.token || response.data?.accessToken;

      if (authToken) {
        setAuth(userObj, authToken);
        const returnedAddresses = resData?.addresses || response.data?.addresses;
        if (Array.isArray(returnedAddresses) && returnedAddresses.length > 0) {
          queryClient.setQueryData(['addresses'], returnedAddresses);
        }
        try {
          const profileRes = await api.get('/auth/profile', {
            headers: { Authorization: `Bearer ${authToken}` },
          });
          if (profileRes.data?.data) {
            userObj = profileRes.data.data.user || profileRes.data.data;
            setAuth(userObj, authToken);
          }
        } catch (profileErr) {
          console.warn('Profile fetch after login notice:', profileErr);
        }
        identifyInHubSpot(userObj?.email);
      }

      setTimeout(() => {
        setIsVerifyingModal(false);
        navigate(from, { replace: true });
      }, 400);
    } catch (error: any) {
      setIsVerifyingModal(false);
      const msg = error.response?.data?.message || 'Incorrect or expired OTP. Please try again.';
      setErrorMessage(msg);
      setOtp(['', '', '', '', '', '']);
      otpInputRefs.current[0]?.focus();
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#e8f7ee] via-[#f2faf5] to-[#e4f6eb] relative overflow-hidden">
      <SEO
        title="Sign In | Kosmico Wellness"
        noindex={true}
      />
      {/* Decorative botanical ambient blur circles */}
      <div className="absolute top-12 left-1/4 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* LUXURY CARD CONTAINER */}
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-7 sm:p-9 shadow-2xl border border-emerald-100/80 relative transition-all duration-300 hover:shadow-emerald-900/10">

        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/90 border border-emerald-200/60 flex items-center justify-center shadow-inner mb-3 p-2">
            <img
              src="/logo.png"
              alt="Kosmico Wellness"
              className="w-full h-full object-contain drop-shadow-sm"
              onError={(e) => {
                // Fallback icon if logo image is missing
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-[11px] font-semibold tracking-wide uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Pure Ayurvedic Sweetness</span>
          </div>

          <span className="font-serif text-2xl font-bold text-[#064e3b] tracking-tight">
            Kosmico Wellness
          </span>
        </div>

        {/* ================= STEP 1: EMAIL OR PHONE LOGIN ================= */}
        {step === 'email' && (
          <div className="flex flex-col">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 font-sans tracking-tight">
                Continue / Login with OTP
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                Enter your mobile number or email to receive a one-time OTP
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="w-full mb-5 p-3.5 bg-red-50 text-red-700 text-xs rounded-2xl font-medium border border-red-200/80 flex flex-col gap-1.5 animate-shake">
                <div className="flex items-start gap-2">
                  <span className="text-red-500 font-bold shrink-0">⚠️</span>
                  <span className="flex-1">{errorMessage}</span>
                </div>
                {(errorMessage.toLowerCase().includes('no account') || errorMessage.toLowerCase().includes('create an account')) && (
                  <Link
                    to={`/register${location.search}`}
                    state={location.state}
                    className="ml-6 text-[#064e3b] font-bold underline hover:text-emerald-700 text-xs"
                  >
                    Click here to Create an Account &rarr;
                  </Link>
                )}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSendOtp} className="w-full space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-emerald-600 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 font-medium focus:bg-white focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/20 focus:outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Email or Phone Number
                </label>
                <div className="relative flex items-center">
                  <Contact className="w-4 h-4 text-emerald-600 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => handleIdentifierChange(e.target.value)}
                    placeholder="Email or Phone Number"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 font-medium focus:bg-white focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/20 focus:outline-none transition-all shadow-inner"
                    autoFocus
                    required
                  />
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-600 to-[#064e3b] hover:from-emerald-700 hover:to-[#043327] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-900/20 cursor-pointer transition-all duration-200 text-sm flex items-center justify-center gap-2 disabled:opacity-70 mt-2 active:scale-[0.99]"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Code...</span>
                  </>
                ) : (
                  <>
                    <span>Continue with OTP</span>
                    <span className="text-emerald-200">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Trust Badges */}
            <div className="mt-6 pt-5 border-t border-neutral-100 flex items-center justify-center gap-4 text-[11px] text-neutral-500 font-medium">
              <div className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Passwordless</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-Bit Encrypted</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="mt-5 text-center text-xs text-neutral-600">
              Don't have an account?{' '}
              <Link to={`/register${location.search}`} state={location.state} className="text-emerald-600 font-bold hover:text-emerald-700 hover:underline">
                Sign Up
              </Link>
            </div>
          </div>
        )}

        {/* ================= STEP 2: VERIFICATION CODE ================= */}
        {step === 'otp' && (
          <div className="flex flex-col">
            {/* Top Back Navigation Arrow */}
            <button
              onClick={() => {
                setStep('email');
                setErrorMessage(null);
              }}
              className="text-emerald-700 hover:text-emerald-900 -ml-2 mb-3 inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg hover:bg-emerald-50 transition-colors self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {/* Heading & Instructions */}
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-[#064e3b] font-sans">
                Verify Code
              </h2>
              <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                Enter the 6-digit code sent to
                <br />
                <span className="font-bold text-neutral-900 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 inline-block mt-1">
                  {email || identifier}
                </span>
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-4 p-3.5 bg-red-50 text-red-700 text-xs rounded-2xl font-medium border border-red-200 flex items-start gap-2">
                <span className="text-red-500 font-bold shrink-0">⚠️</span>
                <span className="flex-1">{errorMessage}</span>
              </div>
            )}

            {/* 6 Rounded OTP Boxes */}
            <div className="flex justify-between gap-2 mb-6" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    otpInputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-11 h-14 sm:w-12 sm:h-15 text-center font-extrabold text-2xl rounded-2xl bg-neutral-50 border-2 border-neutral-200 text-emerald-900 focus:bg-white focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/20 focus:outline-none transition-all shadow-inner"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              onClick={() => verifyOtpCode(otp.join(''))}
              disabled={otp.join('').length !== 6 || isLoading}
              className="w-full bg-gradient-to-r from-emerald-600 to-[#064e3b] hover:from-emerald-700 hover:to-[#043327] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-900/20 cursor-pointer transition-all duration-200 text-sm flex items-center justify-center gap-2 disabled:opacity-60 active:scale-[0.99]"
            >
              <span>Verify & Access Account</span>
            </button>

            {/* Resend Code / Timer */}
            <div className="mt-6 text-center text-xs">
              {canResend ? (
                <div className="space-y-1">
                  <p className="text-neutral-500">Didn't receive the email?</p>
                  <button
                    onClick={() => handleResendOtp()}
                    className="text-emerald-600 font-bold underline hover:text-emerald-800 cursor-pointer"
                  >
                    Resend 6-Digit Code
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-neutral-500">Resend code available in</p>
                  <p className="text-emerald-700 font-bold text-sm tracking-wider font-mono">
                    {formatTimer(resendTimer)}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================= VERIFYING POPUP MODAL ================= */}
      {isVerifyingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-xs w-full flex flex-col items-center text-center shadow-2xl border border-emerald-100 animate-scale-up">
            <div className="w-12 h-12 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mb-4" />
            <h3 className="text-base font-bold text-neutral-900 mb-1">
              Verifying Code
            </h3>
            <p className="text-xs text-neutral-500">
              Setting up your secure session...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
