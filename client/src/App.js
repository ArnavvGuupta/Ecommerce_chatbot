import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase-config";
import "./App.css";
import EcommerceStore from "./components/EcommerceStore";
import Register from "./components/Register";
import Login from "./components/Login";
import { BrowserRouter,Route,Routes } from "react-router-dom";



function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  // which auth screen to show when logged out: "register" or "login"
  const [authScreen, setAuthScreen] = useState("register");

  useEffect(() => {
    // Keeps the user logged in across page refreshes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthChecked(true);
    });
    return unsubscribe;
  }, []);

  if (!authChecked) {
    // Firebase is still checking whether someone's already logged in
    return <div className="app app--loading">Loading…</div>;
  }

  if (!user) {
    return (
      <div className="app">
        {authScreen === "register" ? (
          <Register
            onRegistered={(newUser) => setUser(newUser)}
            onSwitchToLogin={() => setAuthScreen("login")}
          />
        ) : (
          <Login
            onLoggedIn={(loggedInUser) => setUser(loggedInUser)}
            onSwitchToRegister={() => setAuthScreen("register")}
          />
        )}
      </div>
    );
  }

  // Logged in — show the main chat/shopping experience
 return (
  <div className="app">
    <EcommerceStore 
      onSignIn={() => {
        setUser(null);
        setAuthScreen("register");
      }}
      onLogout={() => setUser(null)}
    />
  </div>
);
}

export default App;
