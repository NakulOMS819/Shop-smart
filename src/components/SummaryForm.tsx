import { Box, Typography } from "@mui/material";

export const FormSummary: React.FC<{editData: any}> = ({editData}) => {
  return (
    <>
      <Typography variant="h6">Summary</Typography>
      <Box display="flex">
        <Typography variant="h6">Product Name </Typography>: {editData?.title}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Description </Typography>: {editData?.description}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Price </Typography>: {editData?.price}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Stock </Typography>: {editData?.stock}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Rating</Typography>: {editData?.rating}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Category</Typography>: {editData?.category}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Comment</Typography>: {editData?.reviews?.map((review: any) => review?.comment)}
      </Box>
      <Box display="flex">
        <Typography variant="h6">Thumbnail URL</Typography>: {editData?.thumbnail}
      </Box>
    </>
  );
};
