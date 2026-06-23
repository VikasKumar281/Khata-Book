import React from "react";
import { Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";

import JCBProfit from "./pages/JCBProfit";
import JCBInvestment from "./pages/JCBInvestment";
import LabourInvestment from "./pages/LabourInvestment";

import WorkTiming from "./pages/WorkTiming";

import MoneyLent from "./pages/MoneyLent";
import MoneyBorrowed from "./pages/MoneyBorrowed";

import History from "./pages/History";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Home />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jcb-profit"
          element={
            <ProtectedRoute>
              <Layout>
                <JCBProfit />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jcb-investment"
          element={
            <ProtectedRoute>
              <Layout>
                <JCBInvestment />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/labour-investment"
          element={
            <ProtectedRoute>
              <Layout>
                <LabourInvestment />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/work-timing"
          element={
            <ProtectedRoute>
              <Layout>
                <WorkTiming />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/money-lent"
          element={
            <ProtectedRoute>
              <Layout>
                <MoneyLent />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/money-borrowed"
          element={
            <ProtectedRoute>
              <Layout>
                <MoneyBorrowed />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <Layout>
                <History />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
