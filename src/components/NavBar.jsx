import { NavLink } from "react-router-dom";

import { useBadget } from "./context/BudgetContext";

const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "Chi siamo" },
    { path: "/product", label: "Prodotti" },
];

const NavBar = () => {

    const { budgetMode, setBudgetMode } = useBadget()

    const activeBudgetMode = () => {
        setBudgetMode(!budgetMode)
    }

    console.log("primo badget", budgetMode);


    return (
        <nav>
            <ul className="navbar-list">
                {links.map((link, index) => (
                    <li key={index}>
                        <NavLink to={link.path}>{link.label} </NavLink>
                    </li>
                ))}
            </ul>
            <button className="btn-badget"
                onClick={activeBudgetMode}>
                {budgetMode ? `Attiva BudgetMode` : `Disattiva BudgetMode`}
            </button>
        </nav>
    )
}

export default NavBar