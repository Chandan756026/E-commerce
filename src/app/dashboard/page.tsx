import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import UserProfile from "@/components/UserProfile";
import Link from "next/link";

const actions = [
  {
    href: "/orders",
    title: "My Orders",
    desc: "Track and view order history",
    accent: "bg-blue-50 text-blue-600",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    ),
  },
  {
    href: "/wishlist",
    title: "Wishlist",
    desc: "Items saved for later",
    accent: "bg-rose-50 text-rose-600",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    ),
  },
  {
    href: "/cart",
    title: "Shopping Cart",
    desc: "Review items before checkout",
    accent: "bg-emerald-50 text-emerald-600",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6 0v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01"
      />
    ),
  },
  {
    href: "/checkout/my-address",
    title: "Addresses",
    desc: "Manage delivery addresses",
    accent: "bg-violet-50 text-violet-600",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </>
    ),
  },
];

const Page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <div className="min-h-screen bg-[var(--background)] pt-[4rem]">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="max-w-5xl mx-auto">
            {/* Heading */}
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                My Account
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Manage your profile, orders, and preferences
              </p>
            </div>

            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 mb-8">
              <UserProfile />
            </div>

            {/* Quick actions */}
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {actions.map((a) => (
                <Link key={a.href} href={a.href} className="group block">
                  <div className="h-full bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${a.accent}`}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {a.icon}
                      </svg>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 flex items-center justify-between">
                      {a.title}
                      <svg
                        className="w-4 h-4 text-gray-300 group-hover:text-gray-900 group-hover:translate-x-0.5 transition-all"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">{a.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Page;
