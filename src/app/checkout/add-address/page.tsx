"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { createDelivery } from "@/redux/actions/deliveryAction";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";

interface AddressFormData {
  full_name: string;
  phone_number: string;
  billing_address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
}

const inputBase =
  "w-full px-3.5 py-2.5 border rounded-xl text-sm shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/80 focus:border-black transition";
const labelBase = "block text-sm font-medium text-gray-700 mb-1.5";
const errorText = "mt-1.5 text-sm text-red-600";

const CheckoutAddressPage = () => {
  const { data } = useSession();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<AddressFormData>>({});
  const [redirectTo, setRedirectTo] = useState<string | null>(null);
  const [geoError, setGeoError] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  const [formData, setFormData] = useState<AddressFormData>({
    full_name: "",
    phone_number: "",
    billing_address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    is_default: true,
  });

  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    if (from) {
      setRedirectTo(from);
    } else if (document.referrer.includes("/checkout/select-address")) {
      setRedirectTo("/checkout/select-address");
    }
  }, []);

  useEffect(() => {
    const pincode = formData.postal_code.trim();
    if (pincode.length !== 6 || !/^\d{6}$/.test(pincode)) {
      setPincodeError("");
      return;
    }
    setPincodeLoading(true);
    setPincodeError("");
    fetch(`/api/pincode?pincode=${pincode}`)
      .then((res) => res.json())
      .then((result) => {
        const entry = result?.[0];
        if (entry?.Status === "Success" && entry.PostOffice?.length) {
          const po = entry.PostOffice[0];
          setFormData((prev) => ({
            ...prev,
            city: po.District || po.Block || po.Name || prev.city,
            state: po.State || prev.state,
            country: "India",
          }));
          setErrors((prev) => ({ ...prev, city: "", state: "", country: "" }));
        } else {
          setPincodeError("Invalid pincode. Enter city & state manually.");
        }
      })
      .catch(() => setPincodeError("Failed to fetch pincode data."))
      .finally(() => setPincodeLoading(false));
  }, [formData.postal_code]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof AddressFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<AddressFormData> = {};

    if (!formData.full_name.trim())
      newErrors.full_name = "Full name is required";
    if (!formData.phone_number.trim())
      newErrors.phone_number = "Phone number is required";
    if (!formData.billing_address_line1.trim())
      newErrors.billing_address_line1 = "Address line 1 is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.postal_code.trim())
      newErrors.postal_code = "Postal code is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (!data?.user?.accessToken) {
      router.push("/login");
      return;
    }

    setIsLoading(true);
    try {
      await dispatch(createDelivery(data.user.accessToken, formData));
      // Redirect to the appropriate page based on the previous route
      if (redirectTo) {
        router.push(redirectTo);
      } else {
        router.push("/");
      }
    } catch (error) {
      console.error("Error creating address:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const autofillLocation = async () => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
          );
          const data = await response.json();

          if (data && data.address) {
            setGeoError("");
            setFormData((prev) => ({
              ...prev,
              billing_address_line1: data.address.road || "",
              address_line2: data.address.neighbourhood || "",
              city:
                data.address.city ||
                data.address.town ||
                data.address.village ||
                "",
              state: data.address.state || "",
              postal_code: data.address.postcode || "",
              country: data.address.country || "",
            }));
          } else {
            setGeoError("Unable to fetch location details.");
          }
        } catch {
          setGeoError("Error fetching location details. Please fill manually.");
        }
      },
      () => {
        setGeoError("Unable to retrieve your location. Please fill manually.");
      },
    );
  };

  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Add Delivery Address
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Where should we deliver your order?
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
            {/* Autofill */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-6 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Use my current location
                </p>
                <p className="text-xs text-gray-500">
                  Autofill address fields from GPS
                </p>
                {geoError && (
                  <p className="text-sm text-red-600 mt-1">{geoError}</p>
                )}
              </div>
              <button
                type="button"
                onClick={autofillLocation}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition whitespace-nowrap"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Autofill
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="full_name" className={labelBase}>
                  Full Name *
                </label>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  className={`${inputBase} ${
                    errors.full_name ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.full_name && (
                  <p className={errorText}>{errors.full_name}</p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phone_number" className={labelBase}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone_number"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleInputChange}
                  className={`${inputBase} ${
                    errors.phone_number ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Enter your phone number"
                />
                {errors.phone_number && (
                  <p className={errorText}>{errors.phone_number}</p>
                )}
              </div>

              {/* Address Line 1 */}
              <div>
                <label htmlFor="billing_address_line1" className={labelBase}>
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  id="billing_address_line1"
                  name="billing_address_line1"
                  value={formData.billing_address_line1}
                  onChange={handleInputChange}
                  className={`${inputBase} ${
                    errors.billing_address_line1
                      ? "border-red-400"
                      : "border-gray-200"
                  }`}
                  placeholder="Street address, apartment, suite, etc."
                />
                {errors.billing_address_line1 && (
                  <p className={errorText}>{errors.billing_address_line1}</p>
                )}
              </div>

              {/* Address Line 2 */}
              <div>
                <label htmlFor="address_line2" className={labelBase}>
                  Address Line 2
                </label>
                <input
                  type="text"
                  id="address_line2"
                  name="address_line2"
                  value={formData.address_line2}
                  onChange={handleInputChange}
                  className={`${inputBase} border-gray-200`}
                  placeholder="Apartment, suite, unit, building, floor, etc."
                />
              </div>

              {/* Postal Code (first, drives autofill) and Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="postal_code" className={labelBase}>
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    id="postal_code"
                    name="postal_code"
                    value={formData.postal_code}
                    onChange={handleInputChange}
                    className={`${inputBase} ${
                      errors.postal_code ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Enter postal code"
                  />
                  {pincodeLoading && (
                    <p className="mt-1.5 text-sm text-gray-500 flex items-center gap-1.5">
                      <svg
                        className="animate-spin h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-75"
                        />
                      </svg>
                      Fetching city & state...
                    </p>
                  )}
                  {pincodeError && (
                    <p className="mt-1.5 text-sm text-amber-600">
                      {pincodeError}
                    </p>
                  )}
                  {errors.postal_code && (
                    <p className={errorText}>{errors.postal_code}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className={labelBase}>
                    Country *
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className={`${inputBase} ${
                      errors.country ? "border-red-400" : "border-gray-200"
                    }`}
                  >
                    <option value="">Select country</option>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                  {errors.country && (
                    <p className={errorText}>{errors.country}</p>
                  )}
                </div>
              </div>

              {/* City and State */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="city" className={labelBase}>
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`${inputBase} ${
                      errors.city ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Enter city"
                  />
                  {errors.city && <p className={errorText}>{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="state" className={labelBase}>
                    State *
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={`${inputBase} ${
                      errors.state ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Enter state"
                  />
                  {errors.state && <p className={errorText}>{errors.state}</p>}
                </div>
              </div>

              {/* Default Address Checkbox */}
              <label
                htmlFor="is_default"
                className="flex items-center gap-2.5 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  id="is_default"
                  name="is_default"
                  checked={formData.is_default}
                  onChange={handleInputChange}
                  className="h-4 w-4 accent-black border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">
                  Set as default delivery address
                </span>
              </label>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-black hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />
                        <path
                          d="m12 2a10 10 0 0 1 10 10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-75"
                        />
                      </svg>
                      Saving...
                    </>
                  ) : (
                    "Save Address & Continue"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutAddressPage;
