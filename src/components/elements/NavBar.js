import React from "react";
import MenuItem from "./MenuItem";
import Resume from "../../resume.json";

class NavBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { showMenu: false };
    this.handleMenuClick = this.handleMenuClick.bind(this);
  }

  handleMenuClick(e) {
    const currentState = this.state.showMenu;
    this.setState({ showMenu: !currentState });
  }

  render() {
    return (
      <nav className="navbar is-transparent">
        <div className="container">
          <div className="navbar-brand">
            <a href="/" className="navbar-item title is-unselectable my-name">
              {Resume.basics.name}
            </a>
            <button
              type="button"
              className={
                "navbar-burger burger " +
                (this.state.showMenu ? "is-active" : "")
              }
              aria-label="Menu"
              aria-expanded={this.state.showMenu}
              aria-controls="main-menu"
              onClick={this.handleMenuClick}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
          <div
            id="main-menu"
            className={
              "navbar-menu nav-menu " +
              (this.state.showMenu ? "is-active" : "")
            }
          >
            <div className="navbar-end" onClick={this.handleMenuClick}>
              <MenuItem text="About Me" href="#aboutMe" />
              <MenuItem text="Skills" href="#skills" />
              <MenuItem text="Projects" href="#projects" />
              <MenuItem text="Experience" href="#experience" />
              <MenuItem text="Education" href="#education" />
              <MenuItem text="Certifications" href="#certifications" />
              <MenuItem text="Network" href="#network" />
            </div>
          </div>
        </div>
      </nav>
    );
  }
}

export default NavBar;
