import { Navigate, Outlet } from "react-router-dom";
import PropTypes from "prop-types";
import storeAuth from "../services/storeAuth";

const PublicRoute = ({ children }) => {
    const token = storeAuth((state) => state.token);

    return token
        ? <Navigate to="/dashboard" replace />
        : children || <Outlet />;
};

export default PublicRoute;

PublicRoute.propTypes = { children: PropTypes.node };