
const TextInput = ({ label, placeholder, input_type, value, onChange, name, required = false }) => {
  
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-DARKGRAY-xl font-medium mb-2 text-sm sm:text-base">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={input_type || "text"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        required={required}
        className="w-full bg-transparent placeholder:text-LIGHTGRAY text-DARKGRAY text-sm sm:text-base border border-slate-200 rounded pl-3 pr-6 sm:pr-8 py-2 sm:py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md appearance-none"
      />
    </div>
  );
};

export default TextInput;
