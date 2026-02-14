import { useEffect } from "react";
import useAuthBootstrap from "../../hooks/useAuthBootstrap";
// import useAuthBootstrap from ".../hooks/useAuthBootstrap";

export const AuthBootstrap = ({ children }) => {
  useAuthBootstrap(); // ✅ runs ONCE, safely
  return children;
};

