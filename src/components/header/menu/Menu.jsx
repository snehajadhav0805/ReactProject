import axios from "axios";
import { useEffect, useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [menu, setMenu] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        axios.get("/data/menu-item.json").then((response) => {
          setMenu(response.data.menu);
        });
      } catch (error) {
        console.log("Error fetching menu data:", error);
      }
    };
    fetchMenu();
  }, []);

  const navigateTo = (link) => {
    navigate(link);
  };

  return (
    <>
      <div className="menu-container">
        <ul className="main-menu">
          <img
            src="../../../healthInsurance/images/ICICI-logo.png"
            alt="ICICI Logo"
            onClick={()=>navigateTo("/") }
          />
          {menu.map((item) => {
            return (
              <div className="dropdown">
                <li className="dropbtn" key={item.title}>
                  {item.title}
                </li>
                <div className="dropdown-content">
                  {item.children.map((subItem) => {
                    return (
                    
                        <div className="sub-menu-container" key={subItem.name} onClick={()=>navigateTo(subItem.link)}>
                          <img
                            style={{ width: "50px", height: "20px" }}
                            src={subItem.icon}
                          />
                          <div>
                            <a href="#">{subItem.name}</a>
                            <span className="menu-description">
                              {subItem.description}
                            </span>
                          </div>
                        </div>
                     
                    );
                  })}
                </div>
              </div>
            );
          })}
        </ul>
      </div>
    </>
  );
}
export default Menu;
