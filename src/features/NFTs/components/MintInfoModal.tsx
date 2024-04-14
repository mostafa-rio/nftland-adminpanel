import { TAdminNFTsNFTItem } from "@/types/Entities";
import { Dialog, Typography } from "@mui/material";
import { Box } from "@mui/system";
import CollectionMintForm from "./CollectionMintForm";
import NFTMintForm from "./NFTMintForm";

type Props = {
  open: boolean;
  nft: TAdminNFTsNFTItem;
  onClose: () => void;
};

function MintInfoModal({ open, nft, onClose }: Props) {
  return (
    <Dialog open={open} onClose={onClose}>
      <Box className="m-auto p-5 lg:w-[35rem]">
        <div className="">
          <Typography className="text-xl">اطلاعات {nft.name}</Typography>
          <NFTMintForm nftId={nft.id} />
        </div>
        <div className="mt-14">
          <CollectionMintForm collectionId={nft.collectionId} />
        </div>
      </Box>
    </Dialog>
  );
}

export default MintInfoModal;
