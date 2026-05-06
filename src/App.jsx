import React, { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { ethers } from "ethers";

import Home from './components/Home/Home';
import AboutUs from './components/AboutUs/AboutUs';
import Contact from './components/Contact/Contact';
import Villas from './components/Villa/Villas';
import SingleVilla from './components/Villa/SingleVilla';
import TermsAndConditions from './components/TermsAndConditions/TermsAndConditions';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

import './App.css'

const App = () => {

  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);

  const connectWallet = async () => {

    if (!window.ethereum) {
      alert("Please install MetaMask");
      return;
    }

    try {

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const provider = new ethers.BrowserProvider(window.ethereum);

      const balanceWei = await provider.getBalance(accounts[0]);

      setAccount(accounts[0]);

      setBalance(ethers.formatEther(balanceWei));

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Router>

        <Navbar
          connectWallet={connectWallet}
          account={account}
          balance={balance}
        />


        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/aboutus' element={<AboutUs/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/termsandconditions' element={<TermsAndConditions/>}/>
          <Route path='/villas' element={<Villas/>}/>
          <Route path='/villa/:id' element={<SingleVilla/>}/>
        </Routes>

        <Footer/>

      </Router>
    </>
  )
}

export default App