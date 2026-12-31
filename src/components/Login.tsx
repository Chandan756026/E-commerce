/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { checkPhoneVerification } from "@/redux/actions/userActions";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { sendLoginOtp } from "@/redux/actions/registerActions";
import { getOrCreateGuestId } from "@/utils/guestId";
import { Eye, EyeOff } from "lucide-react";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPhoneForm, setShowPhoneForm] = useState(true);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const router = useRouter();
  const { data } = useSession();
  const dispatch = useDispatch<AppDispatch>();
  const { sendLoginOTP } = useSelector((state: RootState) => state.register);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      redirect: true,
      email,
      password,
      guestId: getOrCreateGuestId() ?? "",
    });

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      dispatch(checkPhoneVerification(data?.user?.accessToken));
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    getOrCreateGuestId();
    // For OAuth providers NextAuth returns a URL to redirect to when
    // using redirect: false. Redirecting client-side ensures we do not
    // read session state before NextAuth completes the sign-in flow.
    const res = await signIn("google", { redirect: false });
    if ((res as any)?.url) {
      window.location.href = (res as any).url;
    }
    // Do not read `data` immediately here; HeaderMain will react to the
    // updated session once the redirect completes and NextAuth updates it.
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("phone", {
      redirect: true,
      phone,
      otp,
      guestId: getOrCreateGuestId() ?? "",
    });
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push("/");
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneLoading(true);
    setPhoneError("");
    if (!phone.match(/^\d{10}$/)) {
      setPhoneError("Enter a valid 10-digit phone number");
      setPhoneLoading(false);
      return;
    }
    dispatch(sendLoginOtp(phone));
    setPhoneLoading(false);
  };

  return (
    <>
      <div className="flex w-full shadow-lg overflow-hidden min-h-screen justify-center items-center">
        <div className="hidden md:flex flex-col items-center justify-center h-full bg-black text-white p-10 min-h-screen">
          <img
            src="/logo1.png"
            alt="The Urban Casual"
            className="mb-4 w-32 invert"
          />
          <h2 className="text-2xl font-semibold mb-2">
            Welcome to The Urban Casual
          </h2>
          <p className="text-gray-300 text-sm text-center max-w-xs">
            Your one-stop destination for all your shopping needs
          </p>
        </div>
        <div className="flex-1 p-8 sm:p-10 bg-white sm:mx-8 md:mx-16 lg:mx-32">
          <div className="text-black text-2xl font-bold mb-6">
            The Urban Casual
          </div>
          <h1 className="text-xl font-semibold text-gray-800 mb-4">
            Sign in to your account
          </h1>
          {error && (
            <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2 mb-4">
              {error}
            </div>
          )}
          <div className="justify-center gap-4 mb-6 flex">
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
            <form
              onSubmit={sendLoginOTP.status ? handlePhoneLogin : handleSendOtp}
            >
              <div className="mb-4">
                <label
                  htmlFor="login-phone"
                  className="block text-sm text-gray-600 mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="login-phone"
                  type="tel"
                  placeholder="Enter 10-digit phone"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError("");
                  }}
                  disabled={sendLoginOTP.loading}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                {phoneError && (
                  <p className="text-red-500 text-sm mt-1">{phoneError}</p>
                )}
              </div>
              {sendLoginOTP.status && (
                <div className="mb-4">
                  <label
                    htmlFor="login-otp"
                    className="block text-sm text-gray-600 mb-2"
                  >
                    OTP
                  </label>
                  <input
                    id="login-otp"
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    autoFocus
                  />
                </div>
              )}
              {sendLoginOTP.error && (
                <p className="text-red-500 text-sm mb-2">
                  {sendLoginOTP.error}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition mt-2 disabled:opacity-50"
                disabled={phoneLoading}
              >
                {phoneLoading
                  ? "Processing..."
                  : sendLoginOTP.status
                    ? "Verify OTP"
                    : "Send OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-600 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block text-sm text-gray-600 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <div className="text-right mb-4">
                <a href="#" className="text-black text-sm hover:underline">
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Sign In"}
              </button>
            </form>
          )}
          <div className="mt-6 text-center text-gray-500 text-sm">
            <span>Or sign in with</span>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <button
              className="px-8 h-12 flex items-center justify-center border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100 transition"
              onClick={handleGoogleSignIn}
              disabled={loading}
              type="button"
            >
              <img src="/google.png" alt="Google" className="mr-2 w-5 h-5" />
              Continue With Google
            </button>
          </div>
          <div className="text-center mt-6 text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a
              href="/register"
              className="text-black font-bold hover:underline"
            >
              Sign up
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
