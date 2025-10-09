import { NavLink } from "react-router-dom";

import { useBudget } from "./context/BudgetContext";

const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "Chi siamo" },
    { path: "/product", label: "Prodotti" },
];

const NavBar = () => {

    const { budgetMode, setBudgetMode } = useBudget()

    const activeBudgetMode = () => {
        setBudgetMode(!budgetMode)
    }

    return (
        <nav>
            <ul className="navbar-list">
                {links.map((link, index) => (
                    <li key={index}>
                        <NavLink to={link.path}>{link.label} </NavLink>
                    </li>
                ))}
            </ul>
            <button className={budgetMode ? "btn-budget red" : "btn-budget green"}
                onClick={activeBudgetMode}>
                {budgetMode ? `Disattiva BudgetMode` : `Attiva BudgetMode`}
            </button>
        </nav>
    )
}

export default NavBar