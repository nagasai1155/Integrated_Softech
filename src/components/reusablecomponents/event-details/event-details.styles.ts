import { styled } from '@mui/material/styles';
import { Button, Stack } from '@mui/material';
import {
  SidebarCard as BaseSidebarCard,
  SidebarHeader,
  HeaderBadge,
  HostInfo as BaseHostInfo,
  Panel as BasePanel,
  PanelRow,
} from '../../invitation-card/invitation-card.styles.ts';

export const SidebarCard = styled(BaseSidebarCard)(({ theme }) => ({
  padding: theme.spacing(1),
  gap: theme.spacing(1),
}));

export const HostInfo = styled(BaseHostInfo)(({ theme }) => ({
  padding: theme.spacing(1),
}));

export const Panel = styled(BasePanel)(({ theme }) => ({
  padding: theme.spacing(1),
}));

export { SidebarHeader, HeaderBadge, PanelRow };

export const PillButtonPrimary = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.5, 1.5),
  color: '#000',
  background: 'linear-gradient(180deg, #F0F0F0 0%, #CFCFCF 100%)',
  border: '1px solid rgba(255,255,255,0.16)',
  minWidth: 80,
  height: 32,
  fontSize: '0.75rem',
  '&:hover': { background: 'linear-gradient(180deg, #FFFFFF 0%, #DADADA 100%)' },
}));

export const PillButtonSecondary = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.5, 1.5),
  color: 'white',
  borderColor: 'rgba(255, 255, 255, 0.2)',
  minWidth: 80,
  height: 32,
  fontSize: '0.75rem',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  backgroundColor: 'rgba(255,255,255,0.05)',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
}));

export const DeclinedPill = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.75, 2),
  backgroundColor: 'rgba(255, 0, 0, 0.15)',
  color: '#ff4d4f',
  border: '1px solid rgba(255,0,0,0.2)',
  width: '100%',
  opacity: 1,
  '&:hover': {
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
  },
  '&.Mui-disabled': {
    color: '#ff4d4f',
    backgroundColor: 'rgba(255, 0, 0, 0.15)',
    borderColor: 'rgba(255,0,0,0.2)',
    opacity: 1,
  },
}));

export const CompletedPill = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.75, 2),
  backgroundColor: 'rgba(255,255,255,0.08)',
  color: 'rgba(255,255,255,0.9)',
  border: '1px solid rgba(255,255,255,0.16)',
  width: '100%',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  '&.Mui-disabled': {
    color: 'rgba(255,255,255,0.9)',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.16)',
    opacity: 1,
  },
}));

export const LightPill = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  borderRadius: 9999,
  padding: theme.spacing(0.5, 1.5),
  color: '#000',
  background: 'linear-gradient(180deg, #F0F0F0 0%, #CFCFCF 100%)',
  border: '1px solid rgba(255,255,255,0.16)',
  minWidth: 80,
  height: 32,
  fontSize: '0.75rem',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '&:hover': { background: 'linear-gradient(180deg, #FFFFFF 0%, #DADADA 100%)' },
}));

export const QRPanel = styled(Stack)(({ theme }) => ({
  backgroundColor: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: theme.spacing(1),
  padding: theme.spacing(2),
  alignItems: 'center',
  gap: theme.spacing(2),
}));


