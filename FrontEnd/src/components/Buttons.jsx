const Buttons = ({ label, onClick, type, disabled = false }) => {
  return (
    <div className={"w-full p-2 sm:p-3 gap-8"}>
      <button
        type={type || "button"}
        onClick={onClick}
        disabled={disabled}
        className={`w-full border border-DARKGRAY-300 rounded-xl text-base sm:text-lg md:text-xl text-WHITE font-MARTEL_SANS-bold py-2 sm:py-2.5 md:py-3 px-4 sm:px-6 md:px-8 transition-colors ${
          disabled 
            ? "bg-gray-400 cursor-not-allowed" 
            : "bg-BLUE hover:bg-DARKGRAY"
        }`}
      >
        {label}
      </button>
    </div>
  );
};

export default Buttons;
