"use client";
import { Box, Button, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductDetail({}) {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const storedData = localStorage.getItem("products");
    if (storedData) {
      const products = JSON.parse(storedData);
      const localProduct = products.find((p: any) => String(p.id) === String(id));
      if (localProduct) {
        setProduct(localProduct);
        return;
      }
    }
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error(error));
  }, [id]);

  return (
    <Box p={4}>
      <Button variant="outlined" onClick={() => history.back()}>
        ⬅️ Back
      </Button>

      <Box mt={2} display="flex" gap={4}>
        <img src={product?.thumbnail} alt={product?.title} width={300} />

        <Box>
          <Typography variant="h4">{product?.title}</Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {product?.category}
          </Typography>
          <Typography variant="h5" color="green">
            ${product?.price}
          </Typography>
          <Typography variant="body1" mt={2}>
            {product?.description}
          </Typography>
          <Typography variant="body2" mt={1}>
            Stock: {product?.stock}
          </Typography>
          <Typography variant="body2">Rating: {product?.rating}⭐</Typography>

          {product?.tags && (
            <Typography variant="body2" mt={1}>
              Tags: {product?.tags.join(", ")}
            </Typography>
          )}
        </Box>
      </Box>
      <Box mt={4}>
        <Typography variant="h6">Reviews</Typography>
        {product?.reviews?.map((review: any, index: number) => (
          <Box key={index} mt={1}>
            <Typography>
              <strong>{review.reviewerName}</strong> rated {review.rating}⭐
            </Typography>
            <Typography>{review.comment}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
