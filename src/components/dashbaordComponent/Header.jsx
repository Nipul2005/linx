import { Link } from "react-router";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full h-h-17 bg-bg-white border-b border-secondary/10 py-2">
      <div className="max-w-6xl mx-auto h-full px-5 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/Linx_logo.png"
            alt="LINX"
            className="w-12 h-12 object-contain"
          />

          <span className="text-2xl font-extrabold tracking-tight text-t-black">
            Linx
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-5 py-2 rounded-full font-semibold text-sm transition duration-300">
            <i className="ri-add-line text-white"></i>
            New post
          </button>

          {/* Profile */}
          <Link
            to="/profile"
            className="w-10 h-10 rounded-full overflow-hidden border border-secondary/20 hover:ring-2 hover:ring-primary/30 transition"
          >
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
