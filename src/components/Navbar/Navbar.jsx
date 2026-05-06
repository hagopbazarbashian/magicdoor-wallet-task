import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = ({ connectWallet, account, balance }) => {
  const [navHeight, setNavHeight] = useState(false);
  const navigate = useNavigate();
  const gotoHome = ()=>{
    navigate('/');
  }
  return (
    <>
      <nav className={navHeight ? "show nav" : "nav"}>
        <div className="logo" onClick={()=> gotoHome()}>PROPERTY RENTALS</div>
        <ul>
          <li>
            <Link to={"/aboutus"}>ABOUT US</Link>
          </li>
          <li>
            <Link to={"/villas"}>VILLAS</Link>
          </li>
          <li>
            <Link to={"/contact"}>CONTACT</Link>
          </li>
        </ul>
        <button
          onClick={connectWallet}
          style={{
            padding: "10px 24px",
            cursor: "pointer",
            marginLeft: "20px",
            background: "transparent",
            border: "2px solid white",
            color: "white",
            borderRadius: "30px",
            fontSize: "15px",
            fontWeight: "600",
            transition: "0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "white";
            e.target.style.color = "black";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "white";
          }}
        >
          {account
            ? `${account.slice(0, 6)}...${account.slice(-4)}`
            : "Connect Wallet"}
        </button>
        {balance && (
          <p
            style={{
              color: "white",
              fontSize: "13px",
              marginTop: "5px",
              textAlign: "center"
            }}
          >
            {parseFloat(balance).toFixed(4)} ETH
          </p>
        )}
        
        <RxHamburgerMenu
          className="hamburger"
          onClick={() => setNavHeight(!navHeight)}
        />
      </nav>
    </>
  );
};

export default Navbar;