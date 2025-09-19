"use client";

import React from "react";
import styles from "../styles/ProductCard.module.css";
import { useRouter } from "next/navigation";
import { IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { StarRating } from "./StarRating";

const itemsPerPage = 20;

const ProductGrid: React.FC<any> = ({
  products,
  onClickViewButton,
  onEdit,
  currentPage,
  setCurrentPage,
}) => {
  const router = useRouter();

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentProducts = products?.slice(start, end);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((next: any) => next + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev: any) => prev - 1);
  };

  const handleRoute = (id: number) => {
    router.push(`/products/${id}`);
  };

  return (
    <div>
      <div className={styles.grid}>
        {currentProducts
          ?.slice(currentPage === 1 ? 5 : 0)
          ?.map((product: any) => (
            <div
              key={product.id}
              className={styles.card}
              onClick={() => handleRoute(product?.id)}
            >
              <StarRating maxRating={5} messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]} />
              <img
                src={product.thumbnail}
                alt={product.brand}
                className={styles.image}
              />
              <h3 className={styles.title}>{product.brand}</h3>
              <p>{product.description}</p>
              <IconButton
                color="success"
                onClick={(e) => {
                  e.stopPropagation();
                  onClickViewButton(product);
                }}
              >
                <VisibilityOutlinedIcon
                  fontSize="small"
                  sx={{ color: "black" }}
                />
              </IconButton>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(product);
                }}
              >
                <EditOutlinedIcon fontSize="small" sx={{ color: "black" }} />
              </IconButton>
            </div>
          ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "1rem",
          gap: "1rem",
        }}
      >
        <button onClick={handlePrev} disabled={currentPage === 1}>
          ⬅️ Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          Next ➡️
        </button>
      </div>
    </div>
  );
};

export default ProductGrid;
