// Importare il context 
import { createContext, useContext, useState, useEffect } from "react";

// craere una variabile per il context
const buttonContext = createContext();


const BudgetProvider = ({ children }) => {

    return (
        // creare elemnto context.provider
        <buttonContext.Provider
            value={id }
        >
            {/* passare la variabile children inserita nella funzione*/}
            {children}
            </buttonContext.Provider>
            )
}