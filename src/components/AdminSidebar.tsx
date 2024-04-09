import {
  Logout,
  Money,
  PersonOutline,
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
      | "nfts"
      | "admins"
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
        <ListItemButton
          // onClick={handleLogout}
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
