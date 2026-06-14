import ProfileBody from "../components/Profile/ProfileBody/ProfileBody";
import ProfileSideBar from "../components/Profile/ProfileSidebar/ProfileSideBar";
import Page from "../Page/Page";

const Profile = () => {
  return (
    <Page className="profile">
      <div className="sidebar">
        <ProfileSideBar />
      </div>
      <div className="body">
        <div className="profile__container">
          <ProfileBody />
        </div>
      </div>
    </Page>
  );
};

export default Profile;
