import { useState } from "react";
import { PopLogin } from "../../popUp/PopLogin";
import "./TopMenu.css";
import Registration from "../../popUp/Registration.jsx";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUserDetails } from "../../../redux/slices/userDetails";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import Fade from "@mui/material/Fade";
import MenuItem from "@mui/material/MenuItem";

function TopMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [openRegistration, setOpenRegistration] = useState(false);
  const dispatch = useDispatch();
  const logedInUser = useSelector((state) => state.user.userInfo);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleLogin = (mobile) => {
    console.log("Mobile number submitted:", mobile);
    axios.get("/data/login.json").then((response) => {
      const user = response.data.customer.find(
        (customer) => customer.mobile === mobile
      );
      if (user) {
        console.log("user exits");
        sessionStorage.setItem("token", "token");
        dispatch(setUserDetails(user));
        navigate("/dashboard");
      } else {
        console.log("register the user");
        setOpenRegistration(true);
      }
    });

    setIsOpen(false);
  };

  const handleLogOut = () => {
    sessionStorage.removeItem("token");
    dispatch(setUserDetails(null));
    handleClose();
    navigate("/");
  };

  function onRegister(data) {
    console.log("registered data", data);
    sessionStorage.setItem("token", "token");
    setOpenRegistration(false);
    dispatch(setUserDetails(data));
    navigate("/dashboard");
  }
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="top-menu">
      <div className="top-menu-left">
        <ul className="top-menu-list">
          <li>call Back</li>
          <li>Live chat</li>
        </ul>
      </div>
      <div className="top-menu-right">
        <ul className="top-menu-list">
          <li>Help</li>
          <li>Info centre</li>
          <li>
            <a href="#">Investor Relations</a>
          </li>
          <li>Become an advisor</li>
        </ul>
        {!logedInUser && (
          <button onClick={() => setIsOpen(true)}>Login </button>
        )}
        {logedInUser && (
          <>
            <Button
              id="fade-button"
              aria-controls={open ? "fade-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
              sx={{
                fontSize: "16px !important",
                minHeight: "40px !important",
                padding: "0px !important",
                width: "141px !important",
              }}
            >
              {logedInUser?.name}
            </Button>
            <Menu
              id="fade-menu"
              slotProps={{
                list: {
                  "aria-labelledby": "fade-button",
                },
              }}
              slots={{ transition: Fade }}
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
            >
              <MenuItem>Welcome {logedInUser?.name}</MenuItem>
              <MenuItem onClick={() => navigate("/dashboard")}>
                Dashboard
              </MenuItem>
              <MenuItem onClick={handleLogOut}>Logout</MenuItem>
            </Menu>
          </>
        )}

        <PopLogin
          openDialog={isOpen}
          handleLoginClick={handleLogin}
          hancleClose={setIsOpen}
        />
        <Registration
          openRegistration={openRegistration}
          onRegister={onRegister}
          setOpenRegistration={setOpenRegistration}
          handleLoginClick={handleLogin}
        />
      </div>
    </div>
  );
}
export default TopMenu;
