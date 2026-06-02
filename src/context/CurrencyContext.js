import { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {
  const [isRupee, setIsRupee] = useState(false);
  return (
    <CurrencyContext.Provider value={{ isRupee, toggle: () => setIsRupee(r => !r), symbol: isRupee ? '₹' : '$' }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
