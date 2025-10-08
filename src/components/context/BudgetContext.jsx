// Importare il context 
import { createContext, useContext, useState } from "react";

// craere una variabile per il context
const buttonContext = createContext();

const BudgetProvider = ({ children }) => {

    const [budgetMode, setBudgetMode] = useState(false)

    

    return (
        // creare elemnto context.provider
        <buttonContext.Provider
            value={{
                budgetMode,
                setBudgetMode,
            }}
        >
            {/* passare la variabile children inserita nella funzione*/}
            {children}
        </buttonContext.Provider>
    )
}

const useBadget = () => {
    const badget = useContext(buttonContext);
    return badget
}

export { BudgetProvider, useBadget }