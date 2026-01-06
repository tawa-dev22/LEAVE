import logo from "../assets/logo.jpeg";

const Header = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg w-full max-w-[90%] md:max-w-[80%] p-4 sm:p-5 md:p-6 flex flex-col items-center text-center">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
        <img src={logo} alt="Logo" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#003366]">
          Annual Leave Application System
        </h1>
      </div>
      <p className="text-gray-600 text-xs sm:text-sm px-2">
        Ministry of Finance, Economic Development and Investment Promotion
      </p>
    </div>
  );
};

export default Header;
