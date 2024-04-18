import {
  useEditNftMintInfoMutation,
  useGetNFTByIdQuery,
} from "@/RTKQueryService";
import { TEditNftMintInfoPayload } from "@/types/Api.type";
import { TMarketplace, TNFTListingItem } from "@/types/Entities";
import ErrorBox from "@components/ErrorBox";
import Loading from "@components/Loading";
import { Add } from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import moment, { Moment } from "moment";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Props = {
  nftId: number;
};
function NFTMintForm({ nftId }: Props) {
  const {
    data: nftData,
    isLoading: nftLoading,
    error: nftError,
    refetch: refetchNFT,
  } = useGetNFTByIdQuery(nftId);
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<TEditNftMintInfoPayload>({
    resetOptions: {
      keepDefaultValues: true,
      keepValues: true,
    },
  });
  const [mutate, { isLoading }] = useEditNftMintInfoMutation();

  useEffect(() => {
    if (nftData) {
      setValue(
        "listings",
        nftData.listings.map((item: any) => ({
          marketplace: item.marketplace,
          url: item.url,
        }))
      );
      trigger("listings");
    }
  }, [nftData]);

  const submitNftMintInfo = async (data: TEditNftMintInfoPayload) => {
    try {
      await mutate({
        id: nftId,
        // TODO add field for supply and stock
        payload: { ...data, supply: 1, stock: 0 },
      }).unwrap();
      toast.success("اطلاعات با موفقیت ذخیره شد");
    } catch (err) {
      toast.error("خطا در ذخیره اطلاعات");
    }
  };

  if (nftLoading) return <Loading />;
  if (nftError) return <ErrorBox message="خطا در هنگام دریافت اطلاعات" />;

  return (
    <form onSubmit={handleSubmit(submitNftMintInfo)}>
      <TextField
        {...register("tokenId", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: nftData?.tokenId,
        })}
        className="w-full mt-3"
        label="Token Id"
        placeholder="مقدار ID این nft در کاکلشن"
        error={Boolean(errors.tokenId?.message)}
        helperText={errors.tokenId?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <TextField
        {...register("tokenAddress", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: nftData?.tokenAddress,
        })}
        className="w-full mt-3"
        label="Token Address"
        placeholder="آدرس کانترکت کالکشن مطعلق به این nft"
        error={Boolean(errors.tokenAddress?.message)}
        helperText={errors.tokenAddress?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />

      <TextField
        {...register("owner", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: nftData?.owner,
        })}
        className="w-full mt-3"
        label="Owner"
        error={Boolean(errors.owner?.message)}
        placeholder="آدرس ولت مالک nft"
        helperText={errors.owner?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <DateTimePicker
        label="تاریخ ساخت NFT"
        {...register("mintDate", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: nftData?.mintDate,
        })}
        onChange={(value: Moment | null) => {
          if (value) {
            setValue("mintDate", value.toISOString());
          }
        }}
        value={moment(getValues("mintDate"))}
        className="w-full mt-3"
      />

      {/* listings */}
      <div className="mt-5">
        <p>مارکتهایی که این nft در آن لیست شده است:</p>
        <List>
          {getValues("listings") &&
            getValues("listings").map((item) => (
              <ListItem content="dsadsa" key={item.marketplace}>
                <a href={item.url} target="_blank">
                  {item.marketplace}
                </a>
              </ListItem>
            ))}
        </List>
        <ListingForm
          onSubmit={(data) => {
            const newListings = getValues("listings").filter(
              (item) => item.marketplace !== data.marketplace
            );
            setValue("listings", [...newListings, data]);
            trigger("listings");
            toast.success("مارکت اضافه شد");
          }}
        />
      </div>

      {/* submit button */}
      <div className="mt-5">
        <Button type="submit" variant="outlined">
          {isLoading ? (
            <CircularProgress className="w-5 h-5" />
          ) : (
            "ذخیره اطلاعات NFT"
          )}
        </Button>
      </div>
    </form>
  );
}

// MARKET LISTING
const ListingForm = ({
  onSubmit,
}: {
  onSubmit: (data: TNFTListingItem) => void;
}) => {
  const {
    register: registerMarketField,
    getValues: getMarketValue,
    setValue: setMarketValue,
    trigger: triggerMarketFieldSelect,
    handleSubmit: handleSubmitMaket,
    resetField,
    formState: { errors },
  } = useForm<{
    marketplace: TMarketplace;
    url: string;
  }>({
    defaultValues: {
      marketplace: TMarketplace.NftOcean,
      url: "",
    },
  });

  const handleListingFormSubmit = () => {
    handleSubmitMaket((data) => {
      onSubmit(data);
      resetField("url");
    })();
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 mt-5">
        <FormControl fullWidth>
          <InputLabel id="market-select-label">Market</InputLabel>
          <Select
            labelId="market-select-label"
            value={getMarketValue("marketplace")}
            label="Age"
            onChange={(e) => {
              setMarketValue("marketplace", e.target.value as TMarketplace);
              triggerMarketFieldSelect("marketplace");
            }}
          >
            <MenuItem value={TMarketplace.NftOcean}>
              {TMarketplace.NftOcean}
            </MenuItem>
            <MenuItem value={TMarketplace.OpenSea}>
              {TMarketplace.OpenSea}
            </MenuItem>
            <MenuItem value={TMarketplace.Rarible}>
              {TMarketplace.Rarible}
            </MenuItem>
          </Select>
        </FormControl>
        <TextField
          {...registerMarketField("url", {
            required: { value: true, message: "این فیلد الزامی است!" },
          })}
          label="لینک"
          placeholder="لینک nft در مارکت"
          error={Boolean(errors.url?.message)}
          helperText={errors.url?.message}
          FormHelperTextProps={{ className: "text-red-500" }}
        />
      </div>
      <Button
        onClick={handleListingFormSubmit}
        type="button"
        variant="outlined"
        className="mt-3 w-full"
      >
        <Add />
      </Button>
    </div>
  );
};

export default NFTMintForm;
