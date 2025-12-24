import React, { Suspense, lazy } from "react";
import ErrorBoundary from "./components/ErrorBoundary";

// 🔹 Lazy import the Dashboard so it becomes a separate bundle
const Dashboard = lazy(() => import("./pages/Dashboard"));

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔹 ErrorBoundary catches runtime UI crashes */}
      <ErrorBoundary>
        {/* 🔹 Suspense shows loader while Dashboard bundle loads */}
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-screen">
              <p className="text-gray-500 text-lg">Loading dashboard...</p>
            </div>
          }
        >
          <Dashboard />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
