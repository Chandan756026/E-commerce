/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { sendOtp, verifyOtp } from "@/redux/actions/registerActions";
import { AppDispatch, RootState } from "@/redux/store";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrCreateGuestId } from "@/utils/guestId";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [showPhoneForm, setShowPhoneForm] = useState(true);
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailFormError, setEmailFormError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { sendOTP, verifyOTP } = useSelector(
    (state: RootState) => state.register,
  );
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    getOrCreateGuestId();
    const res = await signIn("google", { redirect: false });
    if ((res as any)?.url) {
      window.location.href = (res as any).url;
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneLoading(true);
    setPhoneError("");
    if (!phone.match(/^\d{10}$/)) {
      setPhoneError("Enter a valid 10-digit phone number");
      setPhoneLoading(false);
      return;
    }
    dispatch(sendOtp(phone, firstName, lastName));
    setOtpSent(true);
    setPhoneLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneLoading(true);
    setPhoneError("");
    dispatch(verifyOtp(phone, otp, router, signIn));
    setPhoneLoading(false);
  };

  const handleEmailRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailFormError("");
    if (password !== confirmPassword) {
      setEmailFormError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setEmailFormError("Password must be at least 8 characters.");
      return;
    }
    // Email/password registration not yet implemented
    setEmailFormError(
      "Email registration coming soon. Use phone number or Google.",
    );
  };

  const passwordStrength = (pw: string) => {
    if (!pw) return null;
    if (pw.length < 6)
      return { label: "Weak", color: "bg-red-400", width: "w-1/3" };
    if (pw.length < 10)
      return { label: "Fair", color: "bg-yellow-400", width: "w-2/3" };
    return { label: "Strong", color: "bg-green-500", width: "w-full" };
  };
  const strength = passwordStrength(password);

  return (
    <div className="flex w-full min-h-screen overflow-hidden justify-center items-center">
      <div className="hidden h-full md:flex flex-col items-center justify-center bg-black text-white p-10 min-h-screen">
        <img
          src="/logo1.png"
          alt="The Urban Casual"
          width={280}
          height={160}
          className="mb-4 invert"
        />
        <h2 className="text-2xl font-semibold mb-2">Join The Urban Casual</h2>
        <p className="text-gray-300 text-sm text-center max-w-xs">
          Create an account and start shopping today
        </p>
      </div>
      <div className="flex-1 p-8 sm:p-10 bg-white sm:mx-8 md:mx-16 lg:mx-32 rounded-2xl shadow-lg">
        <div className="text-black text-2xl font-bold mb-6">
          The Urban Casual
        </div>
        <h1 className="text-xl font-semibold text-gray-800 mb-4">
          Create your account
        </h1>
        <div className="flex justify-center gap-4 mb-6">
          <button
            type="button"
            className={`px-6 py-2 rounded-lg font-medium border transition ${
              showPhoneForm
                ? "bg-black text-white border-black"
                : "bg-white text-black border-gray-300"
            }`}
            onClick={() => setShowPhoneForm(true)}
            disabled={showPhoneForm}
          >
            Phone Number
          </button>
          <button
            type="button"
            className={`px-6 py-2 rounded-lg font-medium border transition ${
              !showPhoneForm
                ? "bg-black text-white border-black"
                : "bg-white text-black border-gray-300"
            }`}
            onClick={() => setShowPhoneForm(false)}
            disabled={!showPhoneForm}
          >
            Email &amp; Password
          </button>
        </div>
        {showPhoneForm ? (
          <form onSubmit={sendOTP.status ? handleVerifyOtp : handleSendOtp}>
            <div className="mb-4">
              <label
                htmlFor="reg-first"
                className="block text-sm text-gray-600 mb-2"
              >
                First Name
              </label>
              <input
                id="reg-first"
                type="text"
                placeholder="Enter your first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                disabled={otpSent}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="reg-last"
                className="block text-sm text-gray-600 mb-2"
              >
                Last Name
              </label>
              <input
                id="reg-last"
                type="text"
                placeholder="Enter your last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                disabled={otpSent}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="reg-phone"
                className="block text-sm text-gray-600 mb-2"
              >
                Phone Number
              </label>
              <input
                id="reg-phone"
                type="tel"
                placeholder="Enter 10-digit phone"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError("");
                }}
                disabled={otpSent}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                  phoneError ? "border-red-400" : "border-gray-300"
                }`}
              />
              {phoneError && (
                <p className="text-red-500 text-sm mt-1">{phoneError}</p>
              )}
            </div>
            {otpSent && (
              <div className="mb-4">
                <label
                  htmlFor="reg-otp"
                  className="block text-sm text-gray-600 mb-2"
                >
                  OTP
                </label>
                <input
                  id="reg-otp"
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  autoFocus
                />
              </div>
            )}
            {(!sendOTP.status || phoneError) && (
              <p className="text-red-500 text-sm mb-2">
                {sendOTP.message || phoneError}
              </p>
            )}
            {(verifyOTP.status || phoneError) && (
              <p className="text-red-500 text-sm mb-2">
                {verifyOTP.message || phoneError}
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition mt-2 disabled:opacity-50"
              disabled={phoneLoading}
            >
              {phoneLoading
                ? "Processing..."
                : sendOTP.status
                  ? "Verify OTP"
                  : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleEmailRegister}>
            {emailFormError && (
              <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2 mb-4">
                {emailFormError}
              </div>
            )}
            <div className="mb-4">
              <label
                htmlFor="reg-name"
                className="block text-sm text-gray-600 mb-1"
              >
                Full Name
              </label>
              <input
                type="text"
                id="reg-name"
                placeholder="Enter your full name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="reg-email"
                className="block text-sm text-gray-600 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="reg-email"
                placeholder="Enter your email"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="reg-password"
                className="block text-sm text-gray-600 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="reg-password"
                  placeholder="Create a password (min. 8 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {strength && (
                <div className="mt-2">
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${strength.color} ${strength.width}`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Strength: {strength.label}
                  </p>
                </div>
              )}
            </div>
            <div className="mb-4">
              <label
                htmlFor="reg-confirm"
                className="block text-sm text-gray-600 mb-1"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  id="reg-confirm"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`w-full p-3 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                    confirmPassword && confirmPassword !== password
                      ? "border-red-400"
                      : "border-gray-300"
                  }`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {confirmPassword && confirmPassword !== password && (
                <p className="text-red-500 text-xs mt-1">
                  Passwords do not match
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition"
            >
              Sign Up
            </button>
          </form>
        )}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <span>Or sign up with</span>
        </div>
        <div className="flex justify-center gap-4 mt-4">
          <button
            className="px-8 h-12 flex items-center justify-center border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100 transition"
            onClick={handleGoogleSignIn}
            disabled={loading}
          >
            <img src="/google.png" alt="Google" className="mr-2 w-5 h-5" />
            Continue With Google
          </button>
        </div>
        <div className="text-center mt-6 text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-black font-bold hover:underline">
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
