import { createContext, useEffect, useState } from "react";
import { db } from '../../firebaseConnection';
import { updateDoc, doc, collection, getDocs, query, limit, orderBy, getDoc } from "firebase/firestore";

export const AppContext = createContext({})

export function AppProvider({ children }) {

  useEffect(() => {
    
  }, []);

 

  return (
    <AppContext.Provider value={{
    
    }}>
      {children}
    </AppContext.Provider>
  );
}
