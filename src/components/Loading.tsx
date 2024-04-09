import { CircularProgress } from "@mui/material";

function Loading() {
  return (
    <div className="flex w-full m-auto h-full justify-center">
      <CircularProgress />
    </div>
  );
}

export default Loading;
