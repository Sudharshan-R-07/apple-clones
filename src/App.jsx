import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Button from "./components/Button";
import Footer from "./components/Footer";

function App(){
  return(
    <div>
    <Navbar></Navbar>
    <Hero></Hero>
    <Section></Section>
    <Button></Button>
    <Footer></Footer>
    </div>
  )
  
}

export default App