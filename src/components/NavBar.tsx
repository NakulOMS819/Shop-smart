"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import { Drawer } from "@mui/material";
import AddToCatalog from "./CatalogForm";
import { useRouter } from "next/navigation";
import { HorizontalLinearStepper } from "./stepperComponent";
import { FormSummary } from "./SummaryForm";
import { useState } from "react";
import AddReviews from "./ReviewsForm";

type ResponsiveAppBarProps = {
  openPanel: boolean;
  setOpenPanel: React.Dispatch<React.SetStateAction<boolean>>;
  onFormOpen: () => void;
  dataOnAdd?: (newData: any) => void;
  editData?: any;
  setEditData?: React.Dispatch<React.SetStateAction<any>>;
};

const pages = ["Products", "Pricing", "Blog"];
// const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function AppNavBar({
  openPanel,
  setOpenPanel,
  onFormOpen,
  dataOnAdd,
  editData,
  setEditData,
}: ResponsiveAppBarProps) {
  const router = useRouter();
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleRoute = (id: number) => {
    router.push(`/profile/${id}`);
  };

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            Product Catalog
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography sx={{ textAlign: "center" }}>{page}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <AdbIcon sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            LOGO
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => (
              <Button
                key={page}
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                {page}
              </Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            <Button
              onClick={onFormOpen}
              sx={{ my: 2, color: "white", display: "block" }}
            >
              Add New Product
            </Button>
          </Box>
          <Drawer
            anchor="right"
            open={openPanel}
            onClose={() => setOpenPanel(false)}
          >
            <Box sx={{ width: 800, p: 2 }}>
              <Box pb={2}>
                <Typography variant="h5" pb={1.5} textTransform="capitalize">
                  {!editData ? "Add Product" : "Edit Product"}
                </Typography>
              </Box>
              {/* <AddToCatalog onAdd={dataOnAdd} editData={editData} /> */}
              <HorizontalLinearStepper
                steps={[
                  {
                    label: "Select Pharmacy",
                    stepNumber: 0,
                    component: (
                      <AddToCatalog
                        editData={editData}
                        setEditData={setEditData}
                      />
                    ),
                    isProceedDisable: false,
                  },
                  {
                    label: "Select Rate",
                    stepNumber: 1,
                    component: (
                      <AddReviews
                        editData={editData}
                        setEditData={setEditData}
                      />
                    ),
                    isProceedDisable: false,
                  },
                  {
                    label: "Summary",
                    stepNumber: 2,
                    component: <FormSummary editData={editData} />,
                  },
                ]}
                isProceedDisable={false}
                isFinishButtonVisible
                isLoading={false}
                handleFinish={() => {
                  const newData = {
                    id: editData?.id || Math.floor(Math.random() * 10000),
                    ...editData,
                  };
                  console.log("Saving Final Data:", newData);
                  dataOnAdd?.(newData);
                }}
              />
            </Box>
          </Drawer>
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem onClick={handleCloseUserMenu}>
                <div onClick={() => handleRoute(12)}>
                  <Typography sx={{ textAlign: "center" }}>Profile</Typography>
                </div>
              </MenuItem>
              <MenuItem onClick={handleCloseUserMenu}>
                <Typography sx={{ textAlign: "center" }}>Account</Typography>
              </MenuItem>
              <MenuItem onClick={handleCloseUserMenu}>
                <Typography sx={{ textAlign: "center" }}>Dashboard</Typography>
              </MenuItem>
              <MenuItem onClick={handleCloseUserMenu}>
                <Typography sx={{ textAlign: "center" }}>Logout</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default AppNavBar;
