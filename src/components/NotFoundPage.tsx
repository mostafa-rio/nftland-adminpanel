import { Error } from "@mui/icons-material";
import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import AdminLayout from "./layouts/AdminLayout";

type Props = {};

function NotFoundPage({}: Props) {
  return (
    <AdminLayout>
      <Box className="flex justify-center h-80">
        <div className="m-auto">
          <div className="text-center">
            <Error className="text-4xl text-red-500" />
          </div>
          <Typography className="mt-4">PAGE NOT FOUND</Typography>
        </div>
      </Box>
    </AdminLayout>
  );
}

export default NotFoundPage;
