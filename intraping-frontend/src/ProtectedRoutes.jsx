import { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "./context/createContext";

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);

  if (!token) {
    return <Navigate to="/student-login" replace />;
  }

  return children;
};

export default ProtectedRoute;
