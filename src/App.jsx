import { Routes, Route, Navigate } from "react-router-dom";
import TestApi from "./pages/TestApi.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/test_api" replace />} />
      <Route path="/test_api" element={<TestApi />} />
    </Routes>
  );
}

export default App;
