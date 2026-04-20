import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import CustomSection from "./components/CustomSection";

import MainContainer from "./components/MainContainer";

function App() {
  return (
    <>
    <Navbar></Navbar>
  
  <CustomSection>

  <MainContainer></MainContainer>
  </CustomSection>

    </>
  );
}

export default App;
