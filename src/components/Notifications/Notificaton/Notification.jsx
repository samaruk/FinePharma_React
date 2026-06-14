import { useHistory } from "react-router-dom";
import Card from "../../utilities/Card/Card";
import Summary from "../../utilities/Summary/Summary";
import classes from "./Notification.module.css";

const Notification = ({ notification }) => {
  const history = useHistory();

  const goto = () => {
    if(!notification.Reference)
      return;
    
    history.push('/profile/order/details/' + notification.ReferenceId);
  }

  return (
    <Card
      className={`flex mb-20 bg-foreground p-12 ${classes.notification} ${
        notification.Reference !== "" && classes.pointer
      }`
    }
    onClick={goto}
    >
      <div className={`ml-8 w-full`}>
        <div className="flex justify-between align-center">
          {/* <p className="t-bold t-16 mb-4">
            {notification.Title || "Untitled"}{" "}
          </p> */}
          {notification.Status === "New" && <p className={classes.new}>New</p>}
        </div>
        <Summary displayChar={120} className="line-height t-14">
          {notification.Content}
        </Summary>
      </div>
    </Card>
  );
};

export default Notification;
