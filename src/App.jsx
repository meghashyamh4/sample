// src/App.jsx
import "tailwindcss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignIn,
  SignUp,
  RedirectToSignIn,
} from "@clerk/clerk-react";
import Dashboard from "./Dashboard";
import Upload from "./upload";
import Search from "./search";
import Navigator from "./navigator";
import Recents from "./Recents";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen h-full">
      <BrowserRouter>
        <Routes>
          {/* Protected Route */}
          <Route
            path="/"
            element={
              <>
                <SignedIn>
                  <Dashboard />
                </SignedIn>
                <SignedOut>
                  {/* <RedirectToSignIn />*/}
                  <SignIn />
                </SignedOut>
              </>
            }
          />

          <Route
            path="/upload"
            element={
              <>
                <SignedIn>
                  <div className="flex flex-col min-h-screen w-screen h-full">
                    <Navigator />
                    <Upload />
                  </div>
                </SignedIn>
                <SignedOut>
                  {/* <RedirectToSignIn />*/}
                  <SignIn />
                </SignedOut>
              </>
            }
          />

          <Route
            path="/search"
            element={
              <>
                <SignedIn>
                  <div className="flex flex-col min-h-screen w-screen h-full">
                    <Navigator />
                    <Search />
                  </div>
                </SignedIn>
                <SignedOut>
                  {/* <RedirectToSignIn />*/}
                  <SignIn />
                </SignedOut>
              </>
            }
          />

          {/* Auth Routes */}
          <Route
            path="/sign-in/*"
            element={<SignIn routing="path" path="/sign-in" />}
          />
          <Route
            path="/sign-up/*"
            element={<SignUp routing="path" path="/sign-up" />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
