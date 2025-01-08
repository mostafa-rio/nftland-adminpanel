import { logoutAction } from "@/features/auth/authSlice";
import { useAppDispatch } from "@/hooks";
import {
  Logout,
  Money,
  PersonOutline,
  PhotoAlbumOutlined,
  Settings,
} from "@mui/icons-material";
import { Card, List, ListItemButton, ListItemText } from "@mui/material";
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type Props = {};

function AdminSidebar({}: Props) {
  const pathName = location.pathname;
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    dispatch(logoutAction());
  };
  const isActive = (
    route:
      | "nfts"
      | "admins"
      | "mynfts"
      | "notifications"
      | "transactions"
      | "settings"
  ) => {
    return "/dapp/" + route === pathName;
  };
  return (
    <Card>
      <List className="p-0 max-lg:flex ">
        <ListItem
          title="nftها"
          icon={<PersonOutline />}
          isActive={isActive("nfts")}
          link="/nfts"
        />
        <ListItem
          title="ادمین ها"
          icon={<Money />}
          isActive={isActive("admins")}
          link="/admins"
        />
        <ListItem
          title="تراکنشها"
          icon={<PhotoAlbumOutlined />}
          isActive={isActive("transactions")}
          link="/transactions"
        />
        <ListItem
          title="تنظیمات"
          icon={<Settings />}
          isActive={isActive("settings")}
          link="/settings"
        />
        <ListItemButton
          onClick={handleLogout}
          color="error"
          className={
            "flex py-3 hover:bg-red-600 hover:bg-opacity-10 text-red-600 "
          }
        >
          <Logout className="my-auto" />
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
  const navigate = useNavigate();
  return (
    <ListItemButton
      onClick={() => navigate(link)}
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
