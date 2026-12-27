import Linkbtn from "../components/Linkbtn.jsx";

function LandingPage() {
  return (
    <div className="w-full h-full flex justify-center items-center relative">
      <h1 className="absolute text-[25rem] text-secondary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:tracking-[6rem] md:block hidden text-center w-full font-medium">
        Linx
      </h1>
      <div className="z-1 flex flex-col items-center justify-center p-5">
        <div className="w-50 h-50 overflow-hidden">
          <img src="Linx_logo.png" alt="" className="w-full h-full" />
        </div>

        <h2 className="lg:text-6xl text-4xl font-extrabold text-wrap text-t-black text-center lg:w-2/3">
          Share the moments worth keeping.
        </h2>
        <p className="text-para mt-5 lg:w-3/6 text-center ">
          Linx is where you post your photos, cheer on your friends and follow
          the people who make your day.
        </p>

        <div className="mt-10 flex sm:gap-10 gap-5 justify-between sm:w-auto w-full">
          <Linkbtn
            classes={
              "bg-primary px-7 py-1 rounded-full border border-primary text-white hover:bg-white hover:text-primary cursor-pointer duration-300 font-bold"
            }
            text={"SignUp"}
          />
          <Linkbtn
            classes={
              "bg-white px-8 py-1 border border-primary text-primary hover:text-white rounded-full hover:bg-primary cursor-pointer duration-300 font-bold"
            }
            text={"Login"}
          />
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
