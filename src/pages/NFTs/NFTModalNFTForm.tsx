import { NFTStatusTranslations } from "@/lib/constants";
import { TAdminNFTsNFTItem } from "@/types/Entities";
import { Button, MenuItem, Select, TextField } from "@mui/material";

type Props = {
  nft: TAdminNFTsNFTItem;
};

function NFTModalNFTForm({ nft }: Props) {
  return (
    <form action="">
      <p className="mb-4 text-bold">فرم اطلاعات NFT</p>
      <p className="text-sm text-gray-600">وضعیت NFT</p>
      <Select className="text-black flex gap-2" onChange={() => {}}>
        {Object.keys(NFTStatusTranslations).map((item) => (
          <MenuItem
            key={item}
            className={
              "my-auto bg-transparent " +
              (item === nft.status ? "bg-blue-300" : "")
            }
          >
            <div className="my-auto">
              {
                NFTStatusTranslations[
                  item as keyof typeof NFTStatusTranslations
                ]
              }
            </div>
          </MenuItem>
        ))}
      </Select>
      <TextField
        className="w-full mt-3"
        label="مقدار Token Id"
        value={nft.tokenId || ""}
      />
      <TextField
        className="w-full mt-3"
        label="مقدار Token Address"
        value={nft.tokenAddress || ""}
      />
      <div className="flex gap-5 mt-4">
        <Button variant="contained" color="info">
          ذخیره
        </Button>
      </div>
    </form>
  );
}

export default NFTModalNFTForm;
