import { Box, Typography } from "@mui/material";

export default function ProductDetailComp({product}: any) {
    return (
    <Box p={2} border="1px solid #ccc" borderRadius="8px" mt={4}>
      <Typography variant="h5">{product.title}</Typography>
      <Typography variant="subtitle1">{product.brand} - {product.category}</Typography>
      <img src={product.thumbnail} alt={product.title} width={200} />
      <Typography>{product.description}</Typography>
      <Typography variant="h6" color="green">₹{product.price}</Typography>
    </Box>
  );
}