import React from "react";
import "./common.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Smart Service Portal. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
