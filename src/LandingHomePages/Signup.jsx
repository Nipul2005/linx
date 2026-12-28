import { useState } from "react";
import { Link } from "react-router";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    const { confirmPassword, ...signupData } = formData;

    console.log(signupData);

    // Connect your signup API here
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#D73240] focus:ring-2 focus:ring-[#D73240]/10 transition";

  return (
    <div className="min-h-screen bg-[#FAF9F8] flex items-center justify-center p-5">
      <div className="w-full max-w-6xl min-h-[700px] grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/5">
        {/* Branding Section */}
        <div className="relative bg-[#D73240] text-white p-10 md:p-14 flex flex-col justify-between overflow-hidden">
          <h1 className="text-3xl font-black tracking-tight">
            LINX<span className="text-white/60">.</span>
          </h1>

          <div className="relative z-10">
            <span className="text-xs tracking-[0.3em] font-bold text-white/70 uppercase">
              Connect · Share · Belong
            </span>

            <h2 className="text-5xl md:text-6xl font-black leading-[1.1] mt-6">
              There's a
              <br />
              place for
              <br />
              everyone.
            </h2>

            <p className="text-white/80 mt-6 max-w-sm leading-relaxed">
              Discover people, share your memories and build connections that
              make every day meaningful.
            </p>
          </div>

          <div className="absolute -bottom-32 -right-32 w-96 h-96 border border-white/10 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 border border-white/10 rounded-full" />

          <p className="text-xs text-white/60 tracking-widest uppercase">
            Made for moments that matter.
          </p>
        </div>

        {/* Signup Form */}
        <div className="flex items-center justify-center p-7 sm:p-12 md:p-14">
          <div className="w-full max-w-md">
            <div className="mb-7">
              <p className="text-[#D73240] text-sm font-bold tracking-widest uppercase">
                Get started
              </p>

              <h2 className="text-4xl font-extrabold text-[#171717] mt-3">
                Create account.
              </h2>

              <p className="text-gray-500 mt-3">
                Join LINX and start sharing your world.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Choose a username"
                  autoComplete="username"
                  required
                  minLength={3}
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className={`${inputClass} pr-16`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                    className={`${inputClass} pr-16`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3.5 bg-[#D73240] text-white font-bold rounded-full hover:bg-[#bd2835] transition duration-300"
              >
                Create account →
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-7">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#D73240] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
