import { copyToClipboard, getFileUrl } from "@/lib/helpers";
import { TAdminNFTsNFTItem } from "@/types/Entities";
import { ContentCopy } from "@mui/icons-material";
import { Dialog, IconButton, List, ListItem } from "@mui/material";
import { Box } from "@mui/system";
import NFTModalCollectionForm from "./NFTModalCollectionForm";
import NFTModalNFTForm from "./NFTModalNFTForm";

type Props = {
  open: boolean;
  onClose: () => void;
  nft: TAdminNFTsNFTItem | null;
};

function NFTModal({ nft, open, onClose }: Props) {
  return (
    <Dialog maxWidth="lg" open={open} onClose={onClose}>
      <Box className="m-auto p-5 lg:min-w-[55rem] w-full">
        {nft && (
          <>
            <div className="w-40">
              <img
                src={getFileUrl(nft!.fileId)}
                className="w-full rounded h-auto"
                alt={nft.name}
              />
            </div>
            <List>
              <ListItem>
                <div className="flex gap-2">
                  <div className="my-auto">
                    <IconButton
                      onClick={() =>
                        copyToClipboard(`${nft.name}`, "نام کپی شد")
                      }
                    >
                      <ContentCopy />
                    </IconButton>
                  </div>
                  <div className="my-auto">نام:</div>
                  <div className="my-auto">{nft.name}</div>
                </div>
              </ListItem>

              <ListItem>
                <div className="flex gap-2">
                  <div className="my-auto">
                    <IconButton
                      onClick={() =>
                        copyToClipboard(`${nft.description}`, "توضیحات کپی شد")
                      }
                    >
                      <ContentCopy />
                    </IconButton>
                  </div>
                  <div className="my-auto">توضیحات:</div>
                  <div className="my-auto">{nft.description}</div>
                </div>
              </ListItem>

              <ListItem>
                <div className="flex gap-2">
                  <div className="my-auto">
                    <IconButton
                      onClick={() =>
                        copyToClipboard(`${nft.price}`, "قیمت کپی شد")
                      }
                    >
                      <ContentCopy />
                    </IconButton>
                  </div>
                  <div className="my-auto">قیمت:</div>
                  <div className="my-auto">{nft.price} دلار</div>
                </div>
              </ListItem>

              <ListItem>
                <div className="flex gap-2">
                  <div className="my-auto mr-8">مارکت:</div>
                  <div className="my-auto">{"market"}</div>
                </div>
              </ListItem>
            </List>
            <hr />
            <div className="lg:flex gap-5">
              <div className="mt-10">
                <NFTModalNFTForm nft={nft} />
              </div>

              <div className="mt-10">
                <NFTModalCollectionForm id={nft.collectionId} />
              </div>
            </div>
          </>
        )}
      </Box>
    </Dialog>
  );
}

export default NFTModal;
