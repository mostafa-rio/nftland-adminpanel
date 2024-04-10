import { Button, Dialog, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { DateTimePicker } from "@mui/x-date-pickers";

type Props = {
  open: boolean;
  onClose: () => void;
};

function MintInfoModal({ open, onClose }: Props) {
  return (
    <Dialog open={open} onClose={onClose}>
      <Box className="m-auto p-5 lg:w-[35rem]">
        {/*  "tokenId": "string",
  "tokenAddress": "string",
  "owner": "string",
  "supply": 0,
  "stock": 0,
  "mintDate": "2024-04-10T11:52:56.228Z",
  "metadata": {} */}
        <div className="">
          <Typography className="text-xl">اطلاعات nft</Typography>
          <form>
            <TextField
              className="w-full mt-3"
              label="Token Id"
              placeholder="مقدار ID این nft در کاکلشن"
            />
            <TextField
              className="w-full mt-3"
              label="Supply"
              placeholder="تعداد این ان اف تی در کالکشن"
            />
            <TextField
              className="w-full mt-3"
              label="Owner"
              placeholder="آدرس ولت مالک nft"
            />
            <DateTimePicker
              label="تاریخ ساخت NFT"
              //   ref={ref}
              //   value={moment(value)}
              //   onChange={(e: Moment | null) => {
              //     if (e) {
              //       onChange(e.toISOString());
              //       setValue("startDate", e.toISOString());
              //     }
              //   }}
              className="w-full mt-3"
            />
            <div className="mt-3">
              <Button variant="outlined">ذخیره اطلاعات NFT</Button>
            </div>
          </form>
        </div>
        <div className="mt-14">
          {/*   "tokenAddress": "string",
  "owner": "string",
  "mintDate": "2024-04-10T12:16:42.018Z" */}
          <Typography className="text-xl">اطلاعات کالکشن</Typography>

          <TextField
            className="w-full mt-3"
            label="Token Addres"
            placeholder="آدرس کانترکت مطعلق به کالکشن این nft"
          />

          <DateTimePicker
            label="تاریخ ساخت Collection"
            //   ref={ref}
            //   value={moment(value)}
            //   onChange={(e: Moment | null) => {
            //     if (e) {
            //       onChange(e.toISOString());
            //       setValue("startDate", e.toISOString());
            //     }
            //   }}
            className="w-full mt-3"
          />
          <div className="mt-3">
            <Button variant="outlined">ذخیره اطلاعات کالکشن</Button>
          </div>
        </div>
      </Box>
    </Dialog>
  );
}

export default MintInfoModal;
