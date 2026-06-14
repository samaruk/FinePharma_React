import Path from "../components/Path/Path";
import InputControl from "../components/utilities/InputControl/InputControl";
import Page from "../Page/Page";

const UploadPrescription = () => {
  const PATH = {
    title: "Upload Prescription",
    address: "Home > Upload-Prescription",
  };
  return (
    <Page className="upload-prescription">
      <Path path={PATH}></Path>
      <div className="container my-20 py-16">
        
        <div className="content">
          <div className="form">
            <div className="form__control">
              <InputControl
                name={"name"}
                label={"Name"}
                error={undefined}
                type="text"
              />
            </div>
            <div className="form__control">
              <InputControl
                name={"phone"}
                label={"Phone"}
                error={undefined}
                type="text"
                required
              />
            </div>
            <div className="form__control">
              <InputControl
                name={"email"}
                label={"Mail"}
                error={undefined}
                type="email"
              />
            </div>
            <div className="form__control">
              <InputControl
                name={"file"}
                label={"Select Prescription"}
                error={undefined}
                type="file"
                required
              />
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default UploadPrescription;
