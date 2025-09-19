"use client";
import AppNavBar from "@/components/NavBar";
import ProductGrid from "@/components/ProductCard";
import { useEffect, useState } from "react";
import type { Product } from "@/types/ProductTypes";
import ProductDetailComp from "@/components/ProductOverviewComponent";
import styles from "../styles/ProductCard.module.css";

export default function Home() {
  const [data, setData] = useState<Product[]>([]);
  const [openPanel, setOpenPanel] = useState<boolean>(false);
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editData, setEditData] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);

  const text =
    "React makes it painless to create interactive UIs. " +
    "Design simple views for each state in your application, " +
    "and React will efficiently update and render just the right components. " +
    "Declarative views make your code more predictable and easier to debug.";

  // const dataOnAdd1 = (newData: any) => {
  //   setData((data) => {
  //     const updatedData = [...data, newData];
  //     localStorage.setItem("products", JSON.stringify(updatedData));
  //     return updatedData;
  //   });
  //   setOpenPanel(false);
  // };

  const handleOpenForm = () => {
    setEditData(null);
    setOpenPanel(true);
  };

  const dataOnAdd = (newData: Product) => {
    if (editData) {
      // Editing existing product
      setData((prev: Product[]) => {
        const updated = prev.map((p: Product) =>
          p.id === editData.id ? newData : p
        );
        localStorage.setItem("products", JSON.stringify(updated));
        return updated;
      });
    } else {
      // Adding new product
      setData((prev: Product[]) => {
        const updated = [...prev, newData];
        localStorage.setItem("products", JSON.stringify(updated));
        return updated;
      });
    }
    setOpenPanel(false);
    setEditData(null);
  };

  const handleEdit = (product: Product) => {
    setEditData(product);
    setOpenPanel(true);
  };

  useEffect(() => {
    const storedData = localStorage.getItem("products");
    if (storedData) {
      setData(JSON.parse(storedData));
    } else {
      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => setData(data?.products))
        .catch((error) => console.error(error));
    }
  }, []);

  const charLimit = 200;

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <AppNavBar
        openPanel={openPanel}
        setOpenPanel={setOpenPanel}
        onFormOpen={handleOpenForm}
        dataOnAdd={dataOnAdd}
        editData={editData}
        setEditData={setEditData}
      />
      <div style={{ width: "800px", margin: "20px auto", fontFamily: "Arial" }}>
        <p>{isExpanded ? text : text.substring(0, charLimit) + "..."}</p>
        <button
          type="button"
          onClick={handleToggle}
          style={{
            background: "#E95D08",
            border: "none",
            padding: "6px 12px",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      </div>
      <ProductGrid
        products={data}
        // key={Date.now()}
        onClickViewButton={(product: any) => {
          setSelectedProduct(product);
          setIsClicked(true);
        }}
        onEdit={handleEdit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <span
        className={`${styles.listSpan} ${
          isClicked ? styles.shortInfoActive : ""
        }`}
        onMouseLeave={() => setIsClicked(false)}
      >
        {isClicked && selectedProduct && (
          <ProductDetailComp product={selectedProduct} />
        )}
      </span>
    </div>
  );
}
