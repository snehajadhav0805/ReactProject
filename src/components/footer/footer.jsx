import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./footer.css";
// import { useState } from "react";
import menuData from "../../../public/data/footer.json";

export default function Footer() {
  return (
    <div>
      <footer className="footer-container">
        <div className="footer-content">
          <h2>ICICI Lombard General Insurance Company Limited,</h2>
          <div>
            <p>
              ICICI Lombard House, 414, Veer Savarkar Marg, Near Siddhi Vinayak
              Temple, Prabhadevi, Mumbai - 400025.
              <br />
              Reg. No.115 Email-customersupport@icicilombard.com Fax no - 022
              61961323 Contact - 1800 2666 (Available 24 x 7)
            </p>
          </div>
        </div>
        <div className="item-container">
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography
                sx={{ display: "flex", gap: "50px", width: "100%" }}
                component="span"
              >
                {menuData.footerMenu1.map((menu, index) => (
                  <div key={index} className="footer-menu">
                    <h3>{menu.title}</h3>
                  </div>
                ))}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {menuData.footerMenu1.map((menu, index) => (
                <div key={index} className="footer-menu-items">
                  {menu.items.map((item, idx) => (
                    <p className="sub-links" key={idx}>
                      {item}
                    </p>
                  ))}
                </div>
              ))}
            </AccordionDetails>
          </Accordion>
        </div>
      </footer>
    </div>
  );
}
