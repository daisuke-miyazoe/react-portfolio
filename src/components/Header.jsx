import React from "react";
import "./Header.css";

function Header() {
    return (
        <div className='container'>
            <h3 className="title">daisuke.com</h3>
            <div className="menu">
                <p>About</p>
                <p>Portfolio</p>
                <p>Social</p>
            </div>
        </div>
    )
};

export default Header;