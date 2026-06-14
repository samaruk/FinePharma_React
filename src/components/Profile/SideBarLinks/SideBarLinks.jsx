import { useContext, useCallback, Fragment, useState } from "react";
import { NavLink } from "react-router-dom";
import "./SideBarLinks.css";
import AuthContext from "../../../store/auth-context";
import AppContext from "../../../store/app-context";
import { useHistory } from "react-router-dom";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Alert from "../../utilities/Alert/Alert";
import WindowLoader from '../../utilities/WindowLoader/WindowLoader';

const SideBarLinks = () => {
  const authCtx = useContext(AuthContext);
  const appCtx = useContext(AppContext);
  const history = useHistory();
  const [alert, setAlert] = useState(undefined);
  const [isLoggingOut, setIsLoggingOut] = useState(false);


  const {onLogout} = authCtx;
  const {replace} = history;
  const { removeProducts } = appCtx.wishlist;
  const { destroy } = appCtx.userInfo;
  const logout = useCallback(() => {
    http.post({
      url: endpoint.logout,
      before: () => {
        setIsLoggingOut(true);
      },
      successed: (data) => {
        replace("/");
        onLogout();
        removeProducts();
        destroy();
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsLoggingOut(false);
      },
    });
  }, [onLogout, replace, removeProducts, destroy]);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <Fragment>
      <div className="sidebar-links">
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          to="/profile/order"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Order History</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          to="/profile/prescription"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Prescription History</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          exact
          to="/profile/request"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Request History</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          to="/profile/address"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Edit Address</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>

        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          to="/profile/offer"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Special Offers</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>

        
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          exact
          to="/profile/edit"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Edit Profile</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>
        <NavLink
          className="kill-anchore block t-14 t-bold sidebar__link"
          activeClassName="active"
          to="/profile/complain"
          onClick={scrollToTop}
        >
          <span className="flex justify-between align-center">
            <span>Submit Complain</span> <span className='sidebar__icon'>&#10095;</span>
          </span>
        </NavLink>
        {authCtx.isLoggedIn && (
          <span
            className="kill-anchore block t-14 t-bold sidebar__link warning pointer"
            activeClassName="active"
            onClick={logout}
          >
            Log Out
          </span>
        )}
      </div>
      <WindowLoader when={isLoggingOut} />
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        />
      )}
    </Fragment>
  );
};

export default SideBarLinks;
