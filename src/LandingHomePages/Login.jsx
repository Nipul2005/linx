import { useState } from "react";
import { Link } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Connect your login API here
  };

  return (
    <div className="min-h-screen bg-[#FAF9F8] flex items-center justify-center p-5">
      <div className="w-full max-w-6xl min-h-162.5 grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/5">
        {/* Left Branding Section */}
        <div className="relative bg-primary text-white p-10 md:p-14 flex flex-col justify-between overflow-hidden">
          <Link to={"/"} className="text-3xl font-black tracking-tight">
            LINX<span className="text-white/60">.</span>
          </Link>

          <div className="relative z-10">
            <span className="text-xs tracking-[0.3em] font-bold text-white/70 uppercase">
              Connect · Share · Belong
            </span>

            <h2 className="text-5xl md:text-6xl font-black leading-[1.1] mt-6">
              Your world.
              <br />
              Your people.
              <br />
              Your moments.
            </h2>

            <p className="text-white/80 mt-6 max-w-sm leading-relaxed">
              Discover people, share your memories and stay connected with the
              moments that matter.
            </p>
          </div>

          <div className="absolute -bottom-32 -right-32 w-96 h-96 border border-white/10 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 border border-white/10 rounded-full" />

          <p className="text-xs text-white/60 tracking-widest uppercase">
            Made for moments that matter.
          </p>
        </div>

        {/* Login Section */}
        <div className="flex items-center justify-center p-7 sm:p-12 md:p-16">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <p className="text-primary text-sm font-bold tracking-widest uppercase">
                Welcome back
              </p>

              <h2 className="text-4xl font-extrabold text-[#171717] mt-3">
                Log in to LINX.
              </h2>

              <p className="text-gray-500 mt-3">
                Pick up right where you left off.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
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
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3.5 pr-16 rounded-xl border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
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

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3.5 bg-primary text-white font-bold rounded-full hover:bg-[#bd2835] transition duration-300"
              >
                Log in →
              </button>
            </form>

            <div className="flex items-center gap-4 my-8">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs text-gray-400 uppercase">New here?</span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-bold text-primary hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
