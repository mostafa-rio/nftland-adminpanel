import {
  GroupOutlined,
  Logout,
  Money,
  NotificationsOutlined,
  PersonOutline,
  PhotoAlbum,
  PhotoAlbumOutlined,
} from "@mui/icons-material";
import { Card, List, ListItemButton, ListItemText } from "@mui/material";
import { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = {};

function AdminSidebar({}: Props) {
  const pathName = location.pathname;
  const isActive = (
    route:
      | "account"
      | "referral"
      | "mynfts"
      | "notifications"
      | "transactions"
      | "my-collections"
  ) => {
    return "/dapp/" + route === pathName;
  };
  return (
    <Card>
      <List className="p-0">
        <ListItem
          title="حساب کاربری"
          icon={<PersonOutline />}
          isActive={isActive("account")}
          link="/dapp/account"
        />
        <ListItem
          title="تراکنشها"
          icon={<Money />}
          isActive={isActive("transactions")}
          link="/dapp/transactions"
        />
        <ListItem
          title="ان اف تی های من"
          icon={<PhotoAlbumOutlined />}
          isActive={isActive("mynfts")}
          link="/dapp/mynfts"
        />

        <ListItem
          title="کالکشنهای من"
          icon={<PhotoAlbum />}
          isActive={isActive("my-collections")}
          link="/dapp/my-collections"
        />

        <ListItem
          title="دعوت از دوستان"
          icon={<GroupOutlined />}
          isActive={isActive("referral")}
          link="/dapp/referral"
        />
        <ListItem
          title="اعلان ها"
          icon={<NotificationsOutlined />}
          isActive={isActive("notifications")}
          link="/dapp/notifications"
        />

        <ListItemButton
          // onClick={handleLogout}
          color="error"
          className={
            "flex py-3 hover:bg-red-600 hover:bg-opacity-10 text-red-600 "
          }
        >
          <Logout className="my-auto" />
          {/* <ListItemText className={"my-auto mr-2 text-red text-red-600"}>
            خروج
          </ListItemText> */}
        </ListItemButton>
      </List>
    </Card>
  );
}

const ListItem = ({
  isActive,
  title,
  link,
  icon,
}: {
  isActive: boolean;
  title: string;
  link: string;
  icon: ReactNode;
}) => {
  return (
    <ListItemButton
      LinkComponent={Link}
      href={link}
      style={{ direction: "rtl" }}
      color={isActive ? "primary" : "default"}
      className={
        isActive ? "bg-primary bg-opacity-10" : "text-gray-600 bg-opacity-10"
      }
    >
      <div className={isActive ? "text-primary" : "  text-gray-600"}>
        {icon}
      </div>
      <ListItemText
        className={"mr-2 " + (isActive ? "text-primary" : "  text-gray-600")}
      >
        {title}
      </ListItemText>
    </ListItemButton>
  );
};

export default AdminSidebar;
