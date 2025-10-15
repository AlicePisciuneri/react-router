import { Link } from "react-router-dom"; //navigare senza ricaricare page
export default function Navbar() {
    return (
        <nav>
            <ul>
                <li> <Link to="/">Home</Link></li>

                <li> <Link to="/">About</Link></li>
                <li> <Link to="/">Product</Link></li>
            </ul>
        </nav>
    )

}