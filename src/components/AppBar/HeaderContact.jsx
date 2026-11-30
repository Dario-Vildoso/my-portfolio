
import { Avatar, IconButton, Tooltip } from "@mui/material";

export default function HeaderContact({ imageUrl, onClick }) {
  return (
    <Tooltip
      title="Contact"
      placement="bottom"
      arrow
      slotProps={{
        tooltip: {
          sx: {
            backgroundColor: "#ffffff",
            color: "#101719",
            fontSize: "0.8rem",
            fontWeight: 600,
            padding: "6px 12px",
            borderRadius: "8px",
          },
        },
        arrow: {
          sx: {
            color: "#ffffff",
          },
        },
      }}
    >
      <IconButton
        onClick={onClick}
        className="header-contact"
        aria-label="Go to contact"
        sx={{
            padding: "3px",
            border: "1px solid var(--gold)",
            transition: "border 0.2s ease, transform 0.2s ease",

            "&:hover": {
                border: "8px solid #f0ca0d27",
                backgroundColor: `#f0ca0d52`,
            },
        }}
        >  
        <Avatar
          src={imageUrl}
          alt="Contact"
          sx={{
            width: 38,
            height: 38,
            cursor: "pointer",
            border: "2px solid #f0cb0d",
            transition: "border 0.2s ease, transform 0.2s ease",
            "&:hover": {
              border: "2px solid #f0cb0d",
              transform: "scale(1.15)",
              backgroundColor: `var(--light) padding-box, var(--golden-gradient) border-box`,
            },
            
          }}
        />
      </IconButton>
    </Tooltip>
  );
}
