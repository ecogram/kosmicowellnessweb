import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { X, Smartphone, ShieldCheck, ArrowRight, Loader2, Sparkles, ArrowLeft, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/useAuthStore';
import { useBuyNowStore } from '../../store/useBuyNowStore';
import { extractCartData, getLocalCart, saveLocalCart } from '../../hooks/useCart';
import { identifyInHubSpot } from '../../lib/hubspot';

export const BuyNowOtpModal: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isOpen, pendingItem, redirectTo, closeModal, clearPendingItem } = useBuyNowStore();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [fullName, setFullName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const fullNameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset modal state whenever opened
  useEffect(() => {
    if (isOpen) {
      setStep('phone');
      setFullName('');
      setOtp(['', '', '', '', '', '']);
      setErrorMessage(null);
      setIsLoading(false);
      setIsVerifying(false);
      setResendTimer(30);
      setCanResend(false);
      setTimeout(() => {
        fullNameInputRef.current?.focus();
      }, 120);
    }
  }, [isOpen]);

  // 30-second countdown timer for resend
  useEffect(() => {
    if (!isOpen || step !== 'otp' || resendTimer <= 0) {
      if (resendTimer === 0) setCanResend(true);
      return;
    }
    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, step, resendTimer]);

  if (!isOpen) return null;

  const cleanPhone = phoneInput.replace(/\D/g, '').slice(-10);

  const formatTimer = (seconds: number) => {
    const s = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `00:${s}`;
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (cleanPhone.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      const cleanName = fullName.trim();
      await api.post('/auth/login', {
        ...(cleanName ? { fullName: cleanName } : {}),
        phoneNumber: cleanPhone,
        type: 'auto',
      });

      setStep('otp');
      setResendTimer(30);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      toast.success(`OTP sent to +91 ${cleanPhone}`);

      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 120);
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Failed to send OTP. Please try again.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResend || isLoading) return;
    try {
      setIsLoading(true);
      setErrorMessage(null);
      await api.post('/auth/resend-otp', {
        phoneNumber: cleanPhone,
        purpose: 'auto',
      });
      setResendTimer(30);
      setCanResend(false);
      toast.success('OTP resent successfully');
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Failed to resend OTP. Please try again.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const syncCartAfterLogin = async (authToken: string) => {
    const localCart = getLocalCart();
    const itemsToSync =
      localCart.items.length > 0
        ? localCart.items.map((it) => ({
            productId: it.productId,
            quantity: it.quantity,
            variant: it.variant,
          }))
        : pendingItem
          ? [
              {
                productId: pendingItem.productId,
                quantity: pendingItem.quantity,
                variant: pendingItem.variant,
              },
            ]
          : [];

    if (itemsToSync.length === 0) return;

    let latestCartData = null;
    for (const item of itemsToSync) {
      try {
        const res = await api.post(
          '/cart/add',
          {
            productId: item.productId,
            quantity: item.quantity,
            variant: item.variant,
          },
          { headers: { Authorization: `Bearer ${authToken}` } }
        );
        latestCartData = extractCartData(res.data);
      } catch (err: any) {
        if (err?.response?.status === 404) {
          try {
            const res = await api.post(
              '/cart',
              {
                productId: item.productId,
                quantity: item.quantity,
                variant: item.variant,
              },
              { headers: { Authorization: `Bearer ${authToken}` } }
            );
            latestCartData = extractCartData(res.data);
          } catch (_) {}
        }
      }
    }

    if (latestCartData) {
      saveLocalCart(latestCartData);
      queryClient.setQueryData(['cart'], latestCartData);
    }
    queryClient.invalidateQueries({ queryKey: ['cart'] });
  };

  const verifyOtpCode = async (otpString: string) => {
    if (otpString.length !== 6) {
      setErrorMessage('Please enter the complete 6-digit OTP');
      return;
    }

    try {
      setIsVerifying(true);
      setErrorMessage(null);

      const cleanName = fullName.trim();
      const response = await api.post('/auth/login-verify', {
        ...(cleanName ? { fullName: cleanName } : {}),
        phoneNumber: cleanPhone,
        otp: otpString,
      });

      const resData = response.data?.data || response.data || {};
      const authToken =
        resData?.token ||
        resData?.accessToken ||
        response.data?.token ||
        response.data?.accessToken;

      const resolvedName =
        resData?.user?.name ||
        resData?.name ||
        resData?.fullName ||
        cleanName ||
        '';

      let userObj = resData?.user
        ? {
            ...resData.user,
            ...(resolvedName && (!resData.user.name || resData.user.name === 'User') ? { name: resolvedName } : {}),
          }
        : {
            _id: resData?._id,
            id: resData?._id || resData?.id,
            name: resolvedName,
            email: resData?.email || '',
            phoneNumber: resData?.phoneNumber || `+91${cleanPhone}`,
            isNewUser: resData?.isNewUser,
          };

      if (authToken) {
        setAuth(userObj, authToken);

        // Seed addresses cache if returned in login-verify response
        const returnedAddresses = resData?.addresses || response.data?.addresses;
        if (Array.isArray(returnedAddresses) && returnedAddresses.length > 0) {
          queryClient.setQueryData(['addresses'], returnedAddresses);
        }

        // Fetch full profile in background-safe manner if available
        try {
          const profileRes = await api.get('/auth/profile', {
            headers: { Authorization: `Bearer ${authToken}` },
          });
          if (profileRes.data?.data) {
            userObj = profileRes.data.data.user || profileRes.data.data;
            setAuth(userObj, authToken);
          }
        } catch (_) {}

        if (userObj?.email) {
          identifyInHubSpot(userObj.email);
        }

        // Sync local / buy-now item to backend cart before redirecting to checkout
        await syncCartAfterLogin(authToken);
      }

      toast.success(
        resData?.isNewUser
          ? 'Verified! Continuing to checkout...'
          : 'Welcome back! Redirecting to checkout...'
      );

      const targetRoute = redirectTo || '/checkout';
      clearPendingItem();
      closeModal();
      navigate(targetRoute);
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Incorrect or expired OTP. Please try again.';
      setErrorMessage(msg);
      setOtp(['', '', '', '', '', '']);
      otpInputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (!cleaned && value !== '') return;

    const newOtp = [...otp];
    if (cleaned.length > 1) {
      const digits = cleaned.slice(0, 6).split('');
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

    newOtp[index] = cleaned;
    setOtp(newOtp);

    if (cleaned && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
    if (cleaned && index === 5 && newOtp.every((d) => d !== '')) {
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
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const newOtp = [...otp];
    pasted.split('').forEach((char, idx) => {
      if (idx < 6) newOtp[idx] = char;
    });
    setOtp(newOtp);
    if (pasted.length === 6) {
      verifyOtpCode(pasted);
    } else {
      otpInputRefs.current[pasted.length]?.focus();
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={closeModal}
      />

      {/* Modal Panel */}
      <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-emerald-900/15 overflow-hidden z-10 animate-fade-in-up text-neutral-900">
        {/* Header */}
        <div className="px-5 py-4 bg-emerald-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center border border-white/10 shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold leading-tight text-white">
                Continue / Login with OTP
              </h2>
              <p className="text-[11px] text-emerald-200 font-medium mt-0.5">
                Instant Express Checkout • No Password Needed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="p-2 rounded-xl text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pending Product Summary Pill */}
        {pendingItem && (
          <div className="px-5 py-3 bg-emerald-50/70 border-b border-emerald-900/10 flex items-center gap-3">
            {pendingItem.image && (
              <img
                src={pendingItem.image}
                alt={pendingItem.name}
                className="w-10 h-10 rounded-lg object-cover border border-emerald-900/10 shrink-0"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-emerald-950 truncate">{pendingItem.name}</p>
              <p className="text-[11px] text-emerald-800 font-semibold">
                Qty: {pendingItem.quantity} • ₹{(pendingItem.price * pendingItem.quantity).toLocaleString('en-IN')}
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full shrink-0">
              Express Buy
            </span>
          </div>
        )}

        <div className="p-5 sm:p-6">
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {errorMessage}
            </div>
          )}

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                  Full Name
                </label>
                <div className="flex items-center border-2 border-neutral-200 focus-within:border-emerald-700 rounded-xl overflow-hidden bg-neutral-50/50 transition-colors">
                  <span className="pl-3.5 pr-2 py-3 text-neutral-500 select-none">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    ref={fullNameInputRef}
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter your full name"
                    className="w-full pr-3.5 py-3 text-sm font-semibold text-neutral-900 bg-transparent focus:outline-none placeholder:text-neutral-400 placeholder:font-normal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                  Enter Mobile Number
                </label>
                <div className="flex items-center border-2 border-neutral-200 focus-within:border-emerald-700 rounded-xl overflow-hidden bg-neutral-50/50 transition-colors">
                  <span className="px-3.5 py-3 text-sm font-bold text-neutral-700 bg-neutral-100 border-r border-neutral-200 select-none">
                    +91
                  </span>
                  <input
                    ref={phoneInputRef}
                    type="tel"
                    inputMode="numeric"
                    maxLength={13}
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="98765 43210"
                    className="w-full px-3.5 py-3 text-base font-semibold text-neutral-900 bg-transparent outline-none placeholder:text-neutral-400"
                    required
                  />
                </div>
                <p className="text-[11px] text-neutral-500 mt-2">
                  New or returning customer — we’ll send a 6-digit OTP via SMS and take you straight to checkout.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading || cleanPhone.length !== 10}
                className="w-full py-3.5 px-4 bg-[#0a7a40] hover:bg-[#086333] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-950/15 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Send OTP &amp; Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setErrorMessage(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Change +91 {cleanPhone}
                </button>
                <span className="text-[11px] font-semibold text-neutral-500">
                  {canResend ? (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={isLoading}
                      className="text-emerald-700 hover:text-emerald-900 font-bold underline cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  ) : (
                    `Resend in ${formatTimer(resendTimer)}`
                  )}
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2.5">
                  Enter 6-Digit OTP
                </label>
                <div className="grid grid-cols-6 gap-2" onPaste={handlePaste}>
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
                      className="w-full h-12 text-center text-lg font-black text-neutral-900 border-2 border-neutral-200 focus:border-emerald-700 rounded-xl bg-neutral-50 focus:bg-white outline-none transition-all"
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => verifyOtpCode(otp.join(''))}
                disabled={isVerifying || otp.some((d) => d === '')}
                className="w-full py-3.5 px-4 bg-[#0a7a40] hover:bg-[#086333] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-950/15 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying &amp; Opening Checkout...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Verify &amp; Proceed to Checkout</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="mt-4 pt-3.5 border-t border-neutral-100 flex items-center justify-center gap-1.5 text-[11px] text-neutral-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>100% Secure OTP Verification • Saved Addresses Auto-Load</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
