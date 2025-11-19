function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative my-5 md:my-10">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent w-full md:w-80"
      />
      <div className="absolute left-3 top-2.5 text-gray-400">🔍</div>
    </div>
  );
}

export default SearchInput;
