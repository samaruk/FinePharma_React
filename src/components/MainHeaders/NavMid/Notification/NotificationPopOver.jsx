import { Fragment, useContext, useState } from "react";
import { useHistory } from "react-router";
import AuthContext from "../../../../store/auth-context";
import Card from "../../../utilities/Card/Card";

const Notification = ({ isVisible }) => {
  const authCtx = useContext(AuthContext);
  const [notices, setNotices] = useState([]);
  const history = useHistory();

  const gotoNotificationPage = () => {
    history.push("/notifications");
  };

  if (!isVisible) {
    return <Fragment></Fragment>;
  }


  const title = <span className='pointer hover-t-primary'>Notification</span>

  return (
    <Card className="absolute notification-popover">
      <h4 className="t-center mb-8">
        {authCtx.isLoggedIn ? title : "Login to See Notifications"}
      </h4>
      {authCtx.isLoggedIn && (
        <div onClick={gotoNotificationPage}>
          <h4 className="t-center mb-8">0 New Notification found</h4>
          {notices.map((notice) => (
            <div className="notification-card p-8 round-corner bb-primary pointer">
              <p className="mb-8">Lorem ipsum dolor sit amet.</p>
              <div>
                <p className="t-gray t-12">20 Jan 21 02:32PM</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default Notification;
