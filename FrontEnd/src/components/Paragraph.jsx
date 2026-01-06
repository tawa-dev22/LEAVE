const Paragraph = (value, label) => {
  return (
    <div className="bg-WHITE rounded p-3 sm:p-4 shadow-sm">
        <p className="text-gray-500 text-xs sm:text-sm mb-1">{label}</p>
        <p className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm md:text-base">{value}</p>
    </div>
  )
}

export default Paragraph