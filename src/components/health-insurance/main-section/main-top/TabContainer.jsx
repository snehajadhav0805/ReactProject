import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { useDispatch, useSelector } from "react-redux";
import "./TabContainer.css";
import TabForm from "./TabForm";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import { setActiveTab } from "../../../../redux/slices/tabContent";
import { useEffect } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useLocation } from "react-router-dom";

function TabContainer() {
  //const [value, setValue] = useState(selectedTab);
  const activeTab = useSelector((state) => state.tab.activeTab);
  const location = useLocation();
  //console.log("Active Tab:", activeTab);
  const dispatch = useDispatch();

  useEffect(() => {
    if (location.pathname) {
      if (
        location.pathname.includes("activate-booster") &&
        !location.pathname.includes("combo")
      ) {
        console.log("Dispatching for activate-booster");
        dispatch(setActiveTab("2"));
      } else if (location.pathname.includes("activate-booster-combo")) {
        dispatch(setActiveTab("3"));
      } else if (
        location.pathname.includes("health-insurance") ||
        location.pathname.includes("elevate")
      ) {
        dispatch(setActiveTab("1"));
      } else {
        dispatch(setActiveTab("4"));
      }
    }
  }, [location, dispatch]);

  const handleChange = (event, newValue) => {
    console.log(event, newValue);
    dispatch(setActiveTab(newValue));
  };

  function handleElevateSubmit(values) {
    console.log("Elevate form submitted", values);
  }
  function handleActivateBoosterSubmit(values) {
    console.log("handleActivateBoosterSubmit", values);
  }
  function handleActivateBoosterComboSubmit(values) {
    console.log("handleActivateBoosterComboSubmit", values);
  }

  return (
    <>
      <div className="container">
        <TabContext value={activeTab}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              TabIndicatorProps={{
                sx: {
                  backgroundColor: "#ff5722",
                  height: 5,
                  borderRadius: 0,
                },
              }}
              sx={{
                "& .MuiTabs-list > button:last-of-type": {
                  borderRight: "none !important",
                },
              }}
            >
              <Tab
                value="1"
                label={
                  <Box display="flex" alignItems="center" gap={1}>
                    <div className="tab-header-container">
                      <div className="tab-text-container">
                        <img
                          src="../healthInsurance/images/elevate.svg"
                          alt="Elevate"
                        />
                        <p>
                          Comprehensive health plan powered by AI that covers it
                          all
                        </p>
                      </div>
                      <img
                        src="../healthInsurance/images/elevateIcon.svg"
                        alt="Elevate"
                      />
                    </div>
                  </Box>
                }
              />
              <Tab
                label={
                  <Box display="flex" alignItems="center" gap={1}>
                    <div className="tab-header-container">
                      <div className="tab-text-container">
                        <img
                          src="../healthInsurance/images/activate-booster-nav-logo.svg"
                          alt="Elevate"
                        />
                        <p>Boost your coverage with super top-up</p>
                      </div>
                      <img
                        src="../healthInsurance/images/health-booster.svg"
                        alt="Elevate"
                      />
                    </div>
                  </Box>
                }
                value="2"
              />
              <Tab
                label={
                  <Box display="flex" alignItems="center" gap={1}>
                    <div className="tab-header-container">
                      <div className="tab-text-container">
                        <h6>Activate Booster (Combo)</h6>
                        <p>High sum insured, low premium combo</p>
                      </div>
                      <img
                        src="../healthInsurance/images/ab-combo-nav-logo.svg"
                        alt="Elevate"
                      />
                    </div>
                  </Box>
                }
                value="3"
              />
              <Tab
                label={
                  <Box display="flex" alignItems="center" gap={1}>
                    <div className="tab-header-container">
                      <div className="tab-text-container">
                        <h6>Personal Protect</h6>
                        <p>Financial support for life-impacting injuries</p>
                      </div>
                      <img
                        src="../healthInsurance/images/personal-protect.svg"
                        alt="Elevate"
                      />
                    </div>
                  </Box>
                }
                value="4"
              />
            </TabList>
          </Box>
          <TabPanel value="1">
            <div className="tab-content">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TabForm onFormSubmit={handleElevateSubmit} />
              </LocalizationProvider>
            </div>
            <div className="links-container">
              <label className="link">
                <div className="link-btn">Port existing policy</div>
                <InfoOutlineIcon />
              </label>

              <label className="link">
                <div className="link-btn">
                  Get NRI health insurance at <strong>25% off</strong>
                </div>
                <InfoOutlineIcon />
              </label>
            </div>
          </TabPanel>
          <TabPanel value="2">
            <div className="tab-content">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TabForm onFormSubmit={handleActivateBoosterSubmit} />
              </LocalizationProvider>
            </div>
          </TabPanel>
          <TabPanel value="3">
            <div className="tab-content">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TabForm onFormSubmit={handleActivateBoosterComboSubmit} />
              </LocalizationProvider>
            </div>
            <div className="links-container">
              <label className="link">
                <div className="link-btn">
                  Get NRI health insurance at <strong>25% off</strong>
                </div>
                <InfoOutlineIcon />
              </label>
            </div>
          </TabPanel>
          <TabPanel value="4">
            <div className="tab-content">
              <form
                className="d-flex justify-content-space-evenly"
                onSubmit={(e) => e.preventDefault}
              >
                <input
                  type="text"
                  placeholder="mobile number"
                  className="mobile-input"
                />
                <input
                  type="email"
                  placeholder=" email"
                  className="email-input"
                />
                <button type="submit" className="get-quote-btn">
                  Get Quote
                </button>
              </form>
            </div>
          </TabPanel>
        </TabContext>
      </div>
    </>
  );
}
export default TabContainer;
