/*!

=========================================================
* Paper Dashboard React - v1.3.2
=========================================================

* Product Page: https://www.creative-tim.com/product/paper-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

* Licensed under MIT (https://github.com/creativetimofficial/paper-dashboard-react/blob/main/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import React, {useEffect, useState} from "react";
import { NavLink,Link, useLocation } from "react-router-dom";
import { Nav }  from "reactstrap";
import { FaCaretRight, FaCaretDown, FaHashtag } from "react-icons/fa";
// javascript plugin used to create scrollbars on windows
import PerfectScrollbar from "perfect-scrollbar";

import logo from "logo.svg";
import logo_mb from '../../assets/img/logo-MB.png'

var ps;

function Sidebar(props) {
  const location = useLocation();
  const sidebar = React.useRef();
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [activeKey, setActiveKey] = useState(null);

  // verifies if routeName is the one active (in browser input)
  const activeRoute = (routeName) => {
    return location.pathname.indexOf(routeName) > -1 ? "active" : "";
  };
//pour le sous-menu
  const toggleSubmenu = (key) => {
    setOpenSubmenus((prevState) => ({
      ...prevState,
      [key]: !prevState[key]
    }));
  };

  React.useEffect(() => {
    if (navigator.platform.indexOf("Win") > -1) {
      ps = new PerfectScrollbar(sidebar.current, {
        suppressScrollX: true,
        suppressScrollY: false,
      });
    }
    return function cleanup() {
      if (navigator.platform.indexOf("Win") > -1) {
        ps.destroy();
      }
    };
  });
  return (
    <div
      className="sidebar"
      data-color={props.bgColor}
      data-active-color={props.activeColor}
    >
      <div className="logo">
        <a
          href="https://www.creative-tim.com"
          className="simple-text logo-mini"
        >
          <div className="logo-img">
            <img src={logo_mb} alt="react-logo" />
          </div>
        </a>
        <a
          href="https://www.creative-tim.com"
          className="simple-text logo-normal"
        >
          Ets MB - TIS
        </a>
      </div>
      <div className="sidebar-wrapper" ref={sidebar}>
        <Nav>
        {props.routes.map((prop, key) => {
            if (prop.children) {
              return (
                <li key={key} >
                    <NavLink className="nav-NavLink" onClick={() => toggleSubmenu(key)}>
                      <i className={prop.icon} />
                      <p><b>{prop.name} {openSubmenus[key]?<FaCaretDown/>:<FaCaretRight/>}</b></p>
                    </NavLink>
                  {openSubmenus[key] && (
                    <ul>
                      {prop.children.map((child, index) => (
                        <li
                          className={activeRoute(prop.path + child.path) + (child.pro ? " active-pro" : "")}
                          key={index}
                        >
                          <Link to={prop.layout + prop.path + child.path} className="nav-NavLink">
                            <p><FaHashtag /> {child.name}</p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            } else {
              
              return (
                 
                <li
                  className={activeRoute(prop.path) + (prop.pro ? " active-pro" : "")}
                  key={key}
                >
                  <NavLink to={prop.layout + prop.path} className="nav-NavLink" >
                    <i className={prop.icon} />
                    <p><b>{prop.name}</b></p>
                  </NavLink>
                </li>
              );
            }
          })}
        </Nav>
      </div>
    </div>
  );
}

export default Sidebar;
