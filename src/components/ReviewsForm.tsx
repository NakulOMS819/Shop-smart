import { Box, Button, Grid, Typography } from "@mui/material";
import { Field, FieldArray, Formik } from "formik";
import { TextField } from "formik-mui";
import { useEffect } from "react";

export default function AddReviews({editData, setEditData}: any) {

    const emptyValues = {
      reviews: [
        {
          rating: "",
          comment: "",
          reviewerName: "",
          reviewerEmail: "",
          date: "",
        },
      ],
    };

    const initialValues = editData
    ? {
        reviews: editData.reviews?.length
          ? editData.reviews
          : emptyValues.reviews,
      }
    : emptyValues;

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      onSubmit={() => {}}
    >
      {(formikProps) => {
        const { values } = formikProps;

        useEffect(() => {
            setEditData((values: any) => ({...editData, reviews: values?.reviews}));
        }, [values])
        
        return (
          <Grid item xs={12} mt={2}>
            <Typography variant="h5" pb={1.5} textTransform="capitalize">
              Add Reviews
            </Typography>
            <FieldArray name="reviews">
              {({ push, remove }) => (
                <Box>
                  {values.reviews.map((idx: any) => (
                    <Box key={idx} mb={2} p={2}>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Field
                            name={`reviews[${idx}].reviewerName`}
                            label="Reviewer Name"
                            component={TextField}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <Field
                            name={`reviews[${idx}].reviewerEmail`}
                            label="Reviewer Email"
                            component={TextField}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <Field
                            name={`reviews[${idx}].rating`}
                            label="Rating"
                            type="number"
                            component={TextField}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <Field
                            name={`reviews[${idx}].comment`}
                            label="Comment"
                            component={TextField}
                            fullWidth
                          />
                        </Grid>
                      </Grid>
                      <Box mt={1} display="flex" justifyContent="flex-end">
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => remove(idx)}
                          disabled={values.reviews.length === 1}
                        >
                          Remove
                        </Button>
                      </Box>
                    </Box>
                  ))}
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    onClick={() =>
                      push({
                        rating: "",
                        comment: "",
                        reviewerName: "",
                        reviewerEmail: "",
                        date: "",
                      })
                    }
                  >
                    Add Review
                  </Button>
                </Box>
              )}
            </FieldArray>
          </Grid>
        );
      }}
    </Formik>
  );
}
