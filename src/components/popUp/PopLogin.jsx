import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useState } from "react";
import Registration from "./Registration.jsx";

export function PopLogin({ openDialog, handleLoginClick, handleClose }) {
  const [mobileNumber, setMobileNumber] = useState("");
  const handleGetOTP = (mobile) => {
    if (!mobile) {
      alert("please provide valid mobile number");
    } else {
      handleLoginClick(mobile);
    }
  };
  return (
    <>
      <Dialog
        open={openDialog}
        onClose={() => handleClose(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Login"}</DialogTitle>
        <DialogContent>
          <Box>
            <TextField
              id="outlined-basic"
              label="Enter your Mobile Number"
              variant="outlined"
              type="tel"
              inputProps={{ maxLength: 10 }}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            sx={{
              backgroundColor: "#ec6625",
              minHeight: "0px !important",
              padding: "0px  !important",
              color: "white",
            }}
            onClick={() => handleGetOTP(mobileNumber)}
          >
            Send OTP
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
