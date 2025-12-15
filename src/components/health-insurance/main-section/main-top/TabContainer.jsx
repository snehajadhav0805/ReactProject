import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { useState } from "react";
import "./TabContainer.css";
import TabForm from "./TabForm";



function TabContainer({ selectedTab }) {
  const [value, setValue] = useState(selectedTab);

  const handleChange = (event, newValue) => {
    console.log(event, newValue);
    setValue(newValue);
  };
  return (
    <>
      <div className="container">
        <TabContext value={value}>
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
                        <p>
                         Boost your coverage with super top-up
                        </p>
                      </div>
                      <img
                        src="../healthInsurance/images/elevateIcon.svg"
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
                value="3"
              />
              <Tab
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
                value="4"
              />
            </TabList>
          </Box>
          <TabPanel value="1">
            <div className="tab-content"><TabForm/></div>
          </TabPanel>
          <TabPanel value="2">
            <div className="tab-content">Tab two</div>
          </TabPanel>
          <TabPanel value="3">
            <div className="tab-content">Tab three</div>
          </TabPanel>
          <TabPanel value="4">
            <div className="tab-content">Tab four</div>
          </TabPanel>
        </TabContext>
      </div>
    </>
  );
}
export default TabContainer;
