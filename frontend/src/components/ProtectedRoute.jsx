import { Navigate, Outlet, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import storeAuth from "../services/storeAuth";

const ProtectedRoute = ({ children }) => {
    const location = useLocation();
    const token = storeAuth((state) => state.token);
    return token
        ? children || <Outlet />
        : <Navigate to="/login" replace state={{ from: location }} />;
};

export default ProtectedRoute;

ProtectedRoute.propTypes = { children: PropTypes.node };