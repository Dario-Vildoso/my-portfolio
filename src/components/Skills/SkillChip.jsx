
import { Box, Chip } from "@mui/material";

export default function SkillChip({
  label,
  color = "var(--mint)",
  icon = null,
  background = "linear-gradient(45deg, " + color + "18 0%, rgba(113, 227, 189, 0.0) 80%)",
  border = "1px solid rgba(113, 227, 189, 0.15)",
  className = "",
  ...props
}) {
  return (
    <Chip
      {...props}
      className={`skill-chip ${className}`.trim()}
      label={
        <Box className="skill-chip-content">
          <span
            className="skill-chip-indicator"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 8px ${color}55`,
            }}
          >
            {icon}
          </span>

          <span className="skill-chip-label">
            {label}
          </span>
        </Box>
      }
      sx={{
        background: background,
        border: "none",
        borderRadius: "25px !important",
        height: "50px !important",
        color: "var(--ink)",
        transition: "background-color 0.3s ease, transform 0.3s ease",
        boxShadow: `inset 5px -5px 20px -10px ${color}22`,

        "&:hover": {
          backgroundColor: color + "22",
          transform: "translateY(-1px)",
          boxShadow: `inset 5px -5px 20px -5px ${color}22, 0 4px 12px -2px ${color}44`,
        },

        "& .MuiChip-label": {
          padding: "0 10px",
        },
      }}
    />
  );
}
