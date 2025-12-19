import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/ProtectedRoute";

interface Props {
  children: JSX.Element;
  role: "user" | "admin";
}

export default function ProtectedRoute({ children, role }: Props) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/login" replace />;

  return children;
}
