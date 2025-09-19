import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Field, Formik } from "formik";
import { TextField } from "formik-mui";
import { useEffect } from "react";

export default function AddToCatalog({ editData, setEditData }: any) {
  const emptyValues = {
    title: "",
    description: "",
    price: "",
    comment: "",
    category: "",
    stock: "",
    thumbnail: "",
    rating: "",    
  };

  const initialValues = editData
    ? {
        ...emptyValues,
        ...editData,
      }
    : emptyValues;

  // const handleSubmit = (values: typeof initialValues, { resetForm }: any) => {
  //   const newData = {
  //     id: editData?.id || Math.floor(Math.random() * 10000),
  //     ...values,
  //     title: values.title,
  //     description: values.description,
  //     price: values.price,
  //     comment: values.comment,
  //     category: values.category,
  //     stock: values.stock,
  //     thumbnail: values.thumbnail,
  //     rating: values.rating,
  //     reviews: values.reviews.map((r: any) => ({
  //       ...r,
  //       rating: Number(r.rating),
  //       date: r.date || new Date().toISOString(),
  //     })),
  //   };
    
  //   onAdd(newData);
  //   resetForm();
  // };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      onSubmit={() => {}}
    >
      {(formikProps) => {
        const { values, touched, errors } = formikProps;

        useEffect(() => {
          setEditData(values);
        }, [values]);

        return (
          // <form>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Field
                  id="title"
                  name="title"
                  type="text"
                  label="Product Name"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.title && errors.title}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="description"
                  name="description"
                  type="text"
                  label="Description"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.description && errors.description}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="price"
                  name="price"
                  type="number"
                  label="Price"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.price && errors.price}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="stock"
                  name="stock"
                  type="number"
                  label="Stock"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.stock && errors.stock}
                />
              </Grid>
              <Grid container item xs={6}>
                <Field
                  id="rating"
                  name="rating"
                  type="text"
                  label="Rating"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.rating && errors.rating}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="category"
                  name="category"
                  type="text"
                  label="Category"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.category && errors.category}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="comment"
                  name="comment"
                  type="text"
                  label="Comment"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.comment && errors.comment}
                />
              </Grid>
              <Grid item xs={6}>
                <Field
                  id="thumbnail"
                  name="thumbnail"
                  type="text"
                  label="Thumbnail URL"
                  variant="outlined"
                  fullWidth
                  component={TextField}
                  helperText={touched.thumbnail && errors.thumbnail}
                />
                {values.thumbnail && (
                  <Box mt={2} textAlign="center">
                    <Typography variant="body2" gutterBottom>
                      Image Preview:
                    </Typography>
                    <img
                      src={values.thumbnail}
                      alt="Thumbnail preview"
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        padding: "4px",
                      }}
                      onError={(e) => {
                        e.currentTarget.src = "";
                        e.currentTarget.alt = "Invalid image URL";
                      }}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          /* </form> */
        );
      }}
    </Formik>
  );
}
