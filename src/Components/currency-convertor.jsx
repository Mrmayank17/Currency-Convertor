import { useEffect, useState } from "react";

const CurrencyConvertor = () => {
  const [currencies, setCurrencies] = useState({});
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);

  // ✅ Fix 1: Use a CORS proxy to bypass the CORS restriction
  const fetchCurrencies = async () => {
    try {
      const response = await fetch(
        "https://corsproxy.io/?https://api.frankfurter.app/currencies"
      );
      const data = await response.json();
      setCurrencies(data);
    } catch (error) {
      console.error("Error Fetching:", error);
    }
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const handleConvert = async () => {
    try {
      const response = await fetch(
        `https://corsproxy.io/?https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );
      const data = await response.json();
      setConvertedAmount(data.rates[toCurrency]);
    } catch (error) {
      console.error("Conversion error:", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-10 p-5 bg-white rounded-lg shadow-md">
      <h2 className="mb-5 text-2xl font-semibold text-gray-700">Currency Convertor</h2>

      {/* Dropdowns */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700">From:</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full border p-2 border-gray-300 rounded-md mt-1"
          >
            {Object.entries(currencies).map(([code, name]) => (
              <option key={code} value={code}>{code} - {name}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700">To:</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full border p-2 border-gray-300 rounded-md mt-1"
          >
            {Object.entries(currencies).map(([code, name]) => (
              <option key={code} value={code}>{code} - {name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700">Amount:</label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          className="w-full border p-2 border-gray-300 shadow-sm rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
        />
      </div>

      <div className="flex justify-end mt-6">
        {/* ✅ Fix 2: Move focus-ring-offset-2 into className, not a bare attribute */}
        <button
          onClick={handleConvert}
          className="bg-indigo-600 text-white py-2 px-5 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Convert
        </button>
      </div>

      {convertedAmount !== null && (
        <div className="mt-4 text-lg font-medium text-right text-green-600">
          {amount} {fromCurrency} = {convertedAmount} {toCurrency}
        </div>
      )}
    </div>
  );
};

export default CurrencyConvertor;