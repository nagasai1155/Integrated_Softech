import { styled } from '@mui/material/styles';
import { Card, Stack, Button, Avatar, SvgIcon } from '@mui/material';

export const StyledCard = styled(Card)(() => ({
  width: '100%',
  backgroundColor: '#000',
  borderRadius: 0,
  overflow: 'hidden',
  boxShadow: 'none',
  display: 'flex',
  flexDirection: 'column',
  margin: 0,
}));

export const TopBar = styled(Stack)(() => ({
  width: '100%',
  minHeight: '36px',
  alignItems: 'flex-start',
  justifyContent: 'center',
  color: 'rgba(255,255,255,0.6)',
  fontSize: '0.75rem',
  paddingLeft: 16,
  paddingRight: 16,
}));

export const HeroSection = styled(Stack)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      'linear-gradient(180deg, rgba(26, 26, 46, 0) 0%, rgba(26, 26, 46, 0.8) 100%)',
    zIndex: 1,
  },
}));

export const HeroImage = styled('img')(({ theme }) => ({
  display: 'flex',
  width: '100%',
  objectFit: 'cover',
  backgroundColor: '#000',
  maxHeight: '50vh',
  [theme.breakpoints.down('md')]: {
    maxHeight: '40vh',
  },
  [theme.breakpoints.down('sm')]: {
    maxHeight: '32vh',
  },
}));

export const ContentSection = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: '#000',
  flex: 1,
  width: '100%',
  maxWidth: '1200px',
  marginLeft: 'auto',
  marginRight: 'auto',
  marginTop: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    marginTop: theme.spacing(2),
  },
}));

export const EventDetailsSection = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: '260px',
  maxWidth: '340px',
  [theme.breakpoints.down('md')]: {
    minWidth: 'auto',
    marginTop: theme.spacing(2),
  },
}));

export const HostInfo = styled(Stack)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  borderRadius: theme.spacing(1),
  padding: theme.spacing(2),
  border: '1px solid rgba(255, 255, 255, 0.08)',
}));

export const EventDetail = styled(Stack)(() => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  minHeight: '32px',
}));

export const ActionButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: theme.spacing(1),
  padding: theme.spacing(1, 3),
  fontSize: '0.875rem',
}));

export const InviterAvatar = styled(Avatar)(() => ({
  backgroundColor: '#ff4081',
  width: 32,
  height: 32,
  fontSize: '0.875rem',
}));

export const Panel = styled(Stack)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  borderRadius: theme.spacing(1),
  border: '1px solid rgba(255, 255, 255, 0.08)',
  padding: theme.spacing(2),
}));

export const PanelRow = styled(Stack)(() => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
}));

export const DetailIcon = styled(SvgIcon)(() => ({
  fontSize: 18,
  color: 'rgba(255, 255, 255, 0.7)',
}));

export const PillButtonPrimary = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.5, 2.5),
  color: '#000',
  background: 'linear-gradient(180deg, #EDEDED 0%, #BDBDBD 100%)',
  minWidth: 100,
  height: 30,
  '&:hover': {
    background: 'linear-gradient(180deg, #FFFFFF 0%, #CFCFCF 100%)',
  },
}));

export const PillButtonSecondary = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.5, 2.5),
  color: 'white',
  borderColor: 'rgba(255, 255, 255, 0.2)',
  minWidth: 100,
  height: 30,
}));

export const SidebarCard = styled(Stack)(({ theme }) => ({
  position: 'relative',
  backgroundColor: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: theme.spacing(1.25),
  padding: theme.spacing(1.5),
  gap: theme.spacing(1.5),
}));

export const SidebarHeader = styled(Stack)(({ theme }) => ({
  position: 'relative',
  paddingBottom: theme.spacing(1),
  color: 'rgba(255,255,255,0.9)',
  fontWeight: 600,
}));

export const HeaderBadge = styled(Avatar)(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(2),
  top: -22,
  width: 32,
  height: 32,
  backgroundColor: '#ff4081',
  fontSize: '0.875rem',
  border: '2px solid #000',
}));


