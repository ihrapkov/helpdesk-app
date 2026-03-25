import "./navbar.css";

import NavbarIcon from "./NavbarIcon";
function Navbar() {
  return (
    <>
      <nav className="navbar">
        <ul className="nav__list">
          <li className="nav__list-item">
            <a className="nav__list-item-link active" href="/">
              Главная
            </a>
          </li>

          <li className="nav__list-item">
            <a href="">Заявки</a>
          </li>

          <li className="nav__list-item">
            <a href="">Проекты</a>
          </li>

          <li className="nav__list-item">
            <a href="">Отчеты</a>
          </li>
        </ul>
      </nav>
      <NavbarIcon />
    </>
  );
}

export default Navbar;
