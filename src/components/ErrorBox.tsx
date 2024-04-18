import { ErrorOutlined } from "@mui/icons-material";
import { Typography } from "@mui/material";
import { Box } from "@mui/system";

type Props = { message: string };

function ErrorBox({ message }: Props) {
  return (
    <Box className="m-auto p-5 lg:w-[35rem]">
      <div className="text-3xl text-center">
        <ErrorOutlined className="text-red-500" />
      </div>
      <Typography className="mt-3">{message}</Typography>
    </Box>
  );
}

export default ErrorBox;
