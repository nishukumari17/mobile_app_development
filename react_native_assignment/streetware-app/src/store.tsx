import React, { createContext } from 'react';

export const StoreContext = createContext<any>({} as any);

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = React.useState(null);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [registeredUser, setRegisteredUser] = React.useState<any>(null);

  return (
    <StoreContext.Provider
      value={{
        profile, setProfile,
        isLoggedIn, setIsLoggedIn,
        registeredUser, setRegisteredUser
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}