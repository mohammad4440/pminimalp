import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import ListItemButton from "@mui/material/ListItemButton";

const HomePage = () => {
  return (
    <>
      <ListItemButton color="error" component={Link} href="/dashboard">
        Dashboard
      </ListItemButton>

      <Button loading variant="outlined" color="standard">
        Book
      </Button>
    </>
  );
};

export default HomePage;
