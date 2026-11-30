import {
  AppBar,
  Box,
  Chip,
  Button,
  Drawer,
  IconButton,
  Tab,
  Tabs,
  Toolbar,
  Stack,
} from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import ChipLink from './ChipLink.jsx';
import HeaderContact from './HeaderContact.jsx';
import goldenImage from '../../assets/images/Golden.jpeg';
export default function SiteHeader({
  activeSection,
  navigation,
  onNavigate,
  menuOpen,
  onMenuOpen,
  onMenuClose,
}) {


return (
  <>
    <Box className="floating-header">
      <Toolbar className="header-inner">
        <button
          className="wordmark"
          onClick={() => onNavigate('inicio')}
        >
          DV<span>_</span>
        </button>

        <Stack
          direction="row"
          spacing={1}
          className="header-links"
        >
          {navigation.map((item) => (
            <ChipLink
              key={item.id}
              label={item.label}
              id={item.id}
              onClick={onNavigate}
              isActive={activeSection === item.id}
            />
          ))}
        </Stack>

        <HeaderContact
          imageUrl={goldenImage}
          onClick={() => onNavigate('contacto')}
        />

        <IconButton
          className="menu-toggle"
          aria-label="Open menu"
          onClick={onMenuOpen}
        >
          <MenuRoundedIcon />
        </IconButton>
      </Toolbar>
    </Box>

    <Drawer
      anchor="right"
      open={menuOpen}
      onClose={onMenuClose}
    >
      <Box className="mobile-drawer">
        <IconButton
          className="drawer-close"
          aria-label="Close menu"
          onClick={onMenuClose}
        >
          <CloseRoundedIcon />
        </IconButton>

        {navigation.map((item, index) => (
          <button
            className="drawer-link"
            key={item.id}
            onClick={() => onNavigate(item.id)}
          >
            <span>0{index + 1}</span>
            {item.label}
          </button>
        ))}
      </Box>
    </Drawer>
  </>
);
}