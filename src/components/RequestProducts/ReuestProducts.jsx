import Page from "../../Page/Page";
import Path from "../Path/Path";
import Request from "../Profile/Request/Request";

const PATH = {
  title: "Order Us",
  address: "Home > Order Us",
};

const RequestProducts = () => {
  return (
    <Page className=' pb-32'>
      <Path path={PATH}></Path>
      <div className="container">
        <Request />
      </div>
    </Page>
  );
};

export default RequestProducts;
