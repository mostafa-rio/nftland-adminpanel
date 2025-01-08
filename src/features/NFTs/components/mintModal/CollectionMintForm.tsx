import {
  useEditCollectionMintInfoMutation,
  useGetCollectionByIdQuery,
} from "@/RTKQueryService";
import {
  TCollectionLink,
  TEditCollectionMintInfoPayload,
} from "@/types/Api.type";
import { TMarketplace } from "@/types/Entities";
import Loading from "@components/Loading";
import { Add } from "@mui/icons-material";
import {
  Button,
  FormControl,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import moment, { Moment } from "moment";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Props = {
  collectionId: number;
};

function CollectionMintForm({ collectionId }: Props) {
  const { data, isLoading } = useGetCollectionByIdQuery(collectionId);
  const {
    handleSubmit,
    register,
    setValue,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<TEditCollectionMintInfoPayload>();
  const [mutate, {}] = useEditCollectionMintInfoMutation();

  const submitCollectionMintInfo = async (
    data: TEditCollectionMintInfoPayload
  ) => {
    console.log(data);
    try {
      await mutate({
        id: collectionId,
        payload: data,
      });

      toast.success("اطلاعات کالکشن با موفقیت ذخیره شد");
    } catch (err) {
      toast.error("خطا در ذخیره اطلاعات. لطفا دوباره تلاش کنید");
    }
  };

  useEffect(() => {
    if (data) {
      setValue("mintDate", data.mintDate);
      trigger("mintDate");
      setValue("links", data.links || []);
    }
  }, [data]);

  if (isLoading) return <Loading />;

  return (
    data && (
      <form onSubmit={handleSubmit(submitCollectionMintInfo)}>
        <Typography className="text-xl">اطلاعات کالکشن</Typography>

        <TextField
          {...register("tokenAddress", {
            required: { value: true, message: "این فیلد الزامی است!" },
            value: data?.tokenAddress,
          })}
          className="w-full mt-3"
          label="Token Addres"
          placeholder="آدرس کانترکت مطعلق به کالکشن این nft"
          helperText={errors.tokenAddress?.message}
          FormHelperTextProps={{ className: "text-red-500" }}
        />

        <TextField
          {...register("owner", {
            required: { value: true, message: "این فیلد الزامی است!" },
            value: data?.owner,
          })}
          className="w-full mt-3"
          label="Owner"
          placeholder="آدرس ولت مالک کالکشن "
          helperText={errors.owner?.message}
          FormHelperTextProps={{ className: "text-red-500" }}
        />

        <DateTimePicker
          label="تاریخ ساخت Collection"
          {...register("mintDate", {
            required: { value: true, message: "این فیلد الزامی است!" },
          })}
          onChange={(e: Moment | null) => {
            if (e) {
              setValue("mintDate", e.toISOString());
            }
          }}
          value={moment(getValues("mintDate"))}
          className="w-full mt-3"
        />

        {/* links */}
        <div className="mt-5">
          <p>مارکتهایی که این nft در آن لیست شده است:</p>
          <List>
            {getValues("links") &&
              getValues("links").map((item) => (
                <ListItem content="dsadsa" key={item.market}>
                  <a href={item.url} target="_blank">
                    {item.market}
                  </a>
                </ListItem>
              ))}
          </List>
          <ListingForm
            onSubmit={(data) => {
              const newListings = getValues("links").filter(
                (item) => item.market !== data.market
              );
              setValue("links", [...newListings, data]);
              trigger("links");
              toast.success("لینک اضافه شد");
            }}
          />
        </div>

        <div className="mt-3">
          <Button type="submit" variant="outlined">
            ذخیره اطلاعات کالکشن
          </Button>
        </div>
      </form>
    )
  );
}

// MARKET LISTING
const ListingForm = ({
  onSubmit,
}: {
  onSubmit: (data: TCollectionLink) => void;
}) => {
  const {
    register: registerMarketField,
    getValues: getMarketValue,
    setValue: setMarketValue,
    trigger: triggerMarketFieldSelect,
    handleSubmit: handleSubmitMaket,
    resetField,
    formState: { errors },
  } = useForm<TCollectionLink>({
    defaultValues: {
      market: TMarketplace.OpenSea,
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
            value={getMarketValue("market")}
            label="Age"
            onChange={(e) => {
              setMarketValue("market", e.target.value as TMarketplace);
              triggerMarketFieldSelect("market");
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

export default CollectionMintForm;
