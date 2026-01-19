import React, { useState } from "react";
import { ViewState, Company } from "./types";

import { companyService } from "./services/companyService";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ModernBackground } from "./components/ModernBackground";

import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { Admin } from "./pages/Admin";
import { Details } from "./pages/Details";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";

import { AppProvider } from "./context";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

/* -----------------------------
   MAIN CONTENT (AUTH-AWARE)
------------------------------ */

const MainContent: React.FC = () => {
  const { currentUser, loading } = useAuth();

  const [view, setView] = useState<ViewState | "LOGIN">("HOME");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  /* -----------------------------
     AUTH LOADING GATE (CRITICAL)
  ------------------------------ */

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-lg">
        Loading application…
      </div>
    );
  }

  /* -----------------------------
     NAVIGATION HANDLERS
  ------------------------------ */

  const handleSelectCompany = (company: Company) => {
    setSelectedCompany(company);
    setView("DETAILS");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToSearch = () => {
    setSelectedCompany(null);
    setView("SEARCH");
  };

  const navigateToAdmin = () => {
    if (!currentUser) {
      setView("LOGIN");
    } else {
      setView("ADMIN");
    }
  };

  /* -----------------------------
     VIEW RENDERER
  ------------------------------ */

  const renderView = () => {
    // Guard ADMIN access
    if (view === "ADMIN" && !currentUser) {
      return (
        <Login
          onLoginSuccess={() => setView("ADMIN")}
        />
      );
    }

    switch (view) {
      case "HOME":
        return <Home onSearchClick={() => setView("SEARCH")} />;

      case "SEARCH":
        return (
          <Search
            service={companyService}
            onSelectCompany={handleSelectCompany}
          />
        );

      case "DETAILS":
        return selectedCompany ? (
          <Details
            company={selectedCompany}
            onBack={handleBackToSearch}
          />
        ) : (
          <Search
            service={companyService}
            onSelectCompany={handleSelectCompany}
          />
        );

      case "ADMIN":
        return <Admin service={companyService} />;

      case "ABOUT":
        return <About />;

      case "CONTACT":
        return <Contact />;

      case "LOGIN":
        return (
          <Login
            onLoginSuccess={() => setView("ADMIN")}
          />
        );

      default:
        return <Home onSearchClick={() => setView("SEARCH")} />;
    }
  };

  /* -----------------------------
     LAYOUT
  ------------------------------ */

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 transition-colors duration-500">
      <ModernBackground />

      <Navbar
        currentView={view as ViewState}
        setView={(v) =>
          v === "ADMIN" ? navigateToAdmin() : setView(v)
        }
      />

      <main className="flex-grow relative z-10 pt-16">
        <div className="animate-fade-in">
          {renderView()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

/* -----------------------------
   APP ROOT (PROVIDERS)
------------------------------ */

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
