import { Route, Switch, Redirect } from "react-router-dom";
import Profile from "../Profile";
import OrderHistory from "../OrderHistory/OrderHistory";
import Address from "../Address/Address";
import Offers from "../Offers/Offers";
import Complain from "../Complain/Complain";
import Prescriptions from "../Prescriptions/Prescriptions";
import RequestOrders from "../RequestOrders/RequestOrders";
import AddressContextProvider from "../../../store/AddressContextProvider";

const ProfileBody = () => {
  return (
    <div className="container">
      <Switch>
        <Route path="/profile" exact>
          <Redirect to="/profile/order/all" />
        </Route>
        <Route path="/profile/edit" exact>
          <Profile />
        </Route>
        <Route path="/profile/order" exact>
          <Redirect to='/profile/order/all' />
        </Route>
        <Route path="/profile/order">
          <OrderHistory />
        </Route>
        <Route path="/profile/prescription">
          <Prescriptions />
        </Route>
        <Route path="/profile/address">
          <AddressContextProvider>
            <Address />
          </AddressContextProvider>
        </Route>
        <Route path="/profile/offer">
          <Offers />
        </Route>
        <Route path="/profile/complain">
          <Complain />
        </Route>
        <Route path="/profile/request">
          <RequestOrders />
        </Route>
        <Route path="/profile/logout">
          <h1>Logout</h1>
        </Route>
      </Switch>
    </div>
  );
};

export default ProfileBody;
