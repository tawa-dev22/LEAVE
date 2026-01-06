import logo from "../assets/logo.jpeg";

const LeftSidePanel = () => {
  return (
        <div className="w-full lg:w-1/2 bg-white flex items-center justify-center overflow-hidden">
            <img
                src={logo}
                alt="background"
                className="w-full h-full object-contain p-4 sm:p-6"
            />
        </div>

  )
}

export default LeftSidePanel