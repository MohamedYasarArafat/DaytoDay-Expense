import { Route, Routes } from "react-router-dom";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import "./App.css";
import HomePage from "./pages/HomePage";
import RegistrationPage from "./pages/Registration";
import LoginPage from "./pages/login";
import TransactionForm from "./pages/IncomeExpensesEntry";
import LayoutWithNav from "./pages/LayoutWithNav";
import Reports from "./pages/Reports";
import ErrorPage from "./pages/ErrorPage";
import ProtectedRoute from "./Constants/protectedRoute";
import TabMenu from "./pages/settings";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/registration" element={<RegistrationPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <LayoutWithNav />
            </ProtectedRoute>
          }
        >
          <Route path="/transactionForm" element={<TransactionForm />} />
          <Route path="/dashboard" element={<Reports />} />
          <Route path="/settings" element={<TabMenu />} />
        </Route>

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

export default App;
