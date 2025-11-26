//App.js
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import VirtualizedList from "./components/VirtualizedList";
import Step1 from "./forms/stepone";
import Step2 from "./forms/steptwo";
import Step3 from "./forms/stepthree";
import { FormProvider } from "./forms/FormContext";

function PageWrapper({ children }) {
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 10); 
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div className={`page-anim ${visible ? "enter" : ""}`} key={location.pathname}>
      {children}
    </div>
  );
}

function Header({ dark, setDark }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <h1 className="logo">React Task</h1>
        <p className="sub">Virtualized List • Multi-Step Form</p>
      </div>

      <div className="header-right">
        <button
          className="btn icon-btn"
          onClick={() => {
            setDark(!dark);
            document.documentElement.classList.toggle("dark-mode", !dark);
          }}
          title="Toggle dark mode"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </header>
  );
}

export default function AppWrapper() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
   
    const saved = localStorage.getItem("ui-dark");
    if (saved === "1") {
      setDark(true);
      document.documentElement.classList.add("dark-mode");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ui-dark", dark ? "1" : "0");
  }, [dark]);

  return (
    <FormProvider>
      <BrowserRouter>
        <Header dark={dark} setDark={setDark} />
        <main className="main-area">
          <PageWrapper>
            <Routes>
              <Route path="/" element={<VirtualizedList />} />
              <Route path="/step1" element={<Step1 />} />
              <Route path="/step2" element={<Step2 />} />
              <Route path="/review" element={<Step3 />} />
            </Routes>
          </PageWrapper>
        </main>
      </BrowserRouter>
    </FormProvider>
  );
}
