import { TUser } from "./Entities";

type TCollectionImage = {
  id: string;
  title: string;
  size: number;
  mimetype: string;
  storage: string;
  userId: number;
  user: TUser;
  createDate: string;
};
