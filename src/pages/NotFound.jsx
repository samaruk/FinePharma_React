import { useHistory } from "react-router";
import Page from "../Page/Page";

const NotFound = () => {
  const history = useHistory();

  const gotoHome = () => {
    history.push("/");
  };

  return (
    <Page className="container center">
      <div className="t-center not-found">
        <h1 className="t-secondary mb-12">PAGE NOT FOUND!</h1>
        <h3 onClick={gotoHome} className="t-primary t-hover-underline pointer">
          GO TO HOME PAGE
        </h3>
      </div>
    </Page>
  );
};

export default NotFound;
