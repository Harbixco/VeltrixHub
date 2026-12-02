import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DemoTopBar from "../DemoTopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import MobileStickyBar from "./components/MobileStickyBar";
import { useFirmConfig } from "./config/firmConfig";
import "./styles/lawfirm.css";

/**
 * Root shell layout for the /law-firm client showcase & personalized multi-page routes.
 */
export default function LawFirmShell() {
  const { pathname } = useLocation();
  const firm = useFirmConfig();

  useEffect(() => {
    if (typeof document !== "undefined" && !firm.isPersonalized) {
      document.title = `${firm.name} — ${firm.tagline}`;
    }
  }, [firm.isPersonalized, firm.name, firm.tagline]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="law-firm-demo">
      <DemoTopBar demoName="Sterling Chambers — Law Firm Practice" />
      <Navbar />
      <main className="pb-14 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyBar />
    </div>
  );
}
