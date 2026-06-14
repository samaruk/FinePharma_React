import "./ProfileSideBar.css";
import SideBarLinks from "../SideBarLinks/SideBarLinks";
import user from "../../../images/member.jpg";
import { useContext, useCallback, useEffect } from "react";
import AuthContext from "../../../store/auth-context";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import AppContext from "../../../store/app-context";

const ProfileSideBar = () => {
  const authCtx = useContext(AuthContext);
  const {userInfo} = useContext(AppContext);

  const urlBuilder = () => {
    return window.BaseUrl + authCtx.user.image;
  }

  const {update} = userInfo;
  const getUserInfo = useCallback(() => {
    http.get({
      url: endpoint.getUserInfo,
      successed: (data) => {
        update(data.notificationCount, data.pendingCash, data.fineCash);
      },
      map: (data) => {
        const wishlist = {};
        let count = 0;
        data.Data.WishListId.forEach(item => { wishlist[item.Id] = item.Id; count++ });

        return {
          wishlist: { ...wishlist, count },
          notificationCount: data.Data.NotificationCount.NotificationCount,
          pendingCash: data.Data.Customer.Pending,
          fineCash: data.Data.Customer.Cashback
        };
      }
    })
  }, [update]);

  useEffect(()=>{
    getUserInfo();
  }, [getUserInfo]);

  return (
    <div className="profile-sidebar bg-foreground">
      <div className="profile-user-info flex column justify-center align-center pt-16">
        <div className="img mb-8">
          <img src={authCtx.user.image ? urlBuilder() : user} alt="" />
        </div>
        <div className="t-center">
          <h4 className="t-16 mb-8 t-bold">{authCtx.user?.name || ""}</h4>
          <p className="t-14 mb-4">{authCtx.user?.phone}</p>
          <p className="t-14 mb-4 t-bold">
            Fine Wallet: {userInfo.fineCash.toFixed(2)} Tk
          </p>
          <p className="t-14 mb-8 t-secondary t-bold">
            Due Amount: {userInfo.pendingCash.toFixed(2)} Tk
          </p>
        </div>
      </div>
      <SideBarLinks />
    </div>
  );
};

export default ProfileSideBar;
