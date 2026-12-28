import Linkbtn from "../components/Linkbtn.jsx";

function LandingPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white flex items-center justify-center px-6 py-16">
      {/* Background typography */}
      <h1
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
    text-[25vw] font-black tracking-tighter text-secondary/4.5
    whitespace-nowrap select-none hidden md:block"
      >
        LINX
      </h1>

      {/* Decorative accents */}
      <div className="absolute top-20 right-[15%] w-3 h-3 rounded-full bg-primary/30" />
      <div className="absolute bottom-24 left-[15%] w-20 h-20 rounded-full border border-primary/10" />

      <main className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        {/* Brand logo */}
        <div className="w-24 h-24 md:w-32 md:h-32 mb-8">
          <img
            src="/Linx_logo.png"
            alt="Linx"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Eyebrow */}
        <span className="text-primary text-xs md:text-sm font-bold tracking-[0.35em] uppercase mb-5">
          CONNECT · SHARE · BELONG
        </span>

        {/* Main heading */}
        <h2
          className="text-5xl sm:text-6xl md:text-8xl font-black
      tracking-tight leading-[1.05] text-t-black"
        >
          Your people.
          <br />
          Your <span className="text-primary">moments.</span>
        </h2>

        {/* Description */}
        <p
          className="text-para text-base md:text-lg leading-relaxed
      mt-7 max-w-xl"
        >
          A place to share what matters, discover new connections, and keep
          every moment alive.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
          <Linkbtn
            classes="bg-primary px-9 py-3 rounded-full border border-primary text-white hover:bg-white hover:text-primary duration-300 font-bold w-full sm:w-auto text-center"
            text="Get Started ↗"
            url="/signup"
          />

          <Linkbtn
            classes="bg-white px-9 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-white duration-300 font-bold w-full sm:w-auto text-center"
            text="Login"
            url="/login"
          />
        </div>

        {/* Footer */}
        <p className="mt-16 text-xs tracking-[0.25em] text-para/60 uppercase">
          Made for moments that matter.
        </p>
      </main>
    </div>
  );
}

export default LandingPage;
