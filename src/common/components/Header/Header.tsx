import s from './Header.module.css'
import {NavLink} from "react-router";

const navItems = [
    {to: '/', label: 'Main'},
    // {to: Path.Main, label: 'Main'},
    {to: "/playlists", label: 'Playlists'},
    {to: "/tracks", label: 'Tracks'},
    {to: "/profile", label: 'Profile'},
]

export const Header = () => {
    return (
        <header className={s.container}>
            <nav>
                <ul className={s.list}>
                    {navItems.map((el) => <li key={el.to}>
                        <NavLink to={el.to}
                                 className={({isActive}) => `link ${isActive ? s.activeLink : ''}`}>
                            {el.label}</NavLink>
                    </li>)}
                </ul>
            </nav>
        </header>
    )
}