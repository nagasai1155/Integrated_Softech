import React, { useState, useEffect } from 'react';
import { Stack, Typography, SvgIcon } from '@mui/material';
import {
  SidebarCard,
  SidebarHeader,
  HeaderBadge,
  HostInfo,
  Panel,
  PanelRow,
  PillButtonPrimary,
  PillButtonSecondary,
  DeclinedPill,
  CompletedPill,
  LightPill,
  QRPanel,
} from './event-details.styles.ts';

export interface EventDetailsProps {
  hostName?: string;
  hostEmail?: string;
  hostPhone?: string;
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  onAccept?: () => void;
  onDecline?: () => void;
}

const EventDetails: React.FC<EventDetailsProps> = ({
  hostName = 'Tom',
  hostEmail = 'tom@email.com',
  hostPhone = '+917389542654',
  eventDate = 'Sep 26, 2025',
  eventTime = '05:00 PM',
  eventLocation = 'Dubai',
  onAccept,
  onDecline,
}) => {
  const hostInitial = hostName?.charAt(0).toUpperCase() ?? 'M';
  const [isDeclined, setIsDeclined] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [showAccepted, setShowAccepted] = useState(false);

  useEffect(() => {
    if (isAccepted) {
      const timer = setTimeout(() => {
        setShowAccepted(true);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isAccepted]);

  return (
    <SidebarCard>
      <SidebarHeader>
        <Typography variant="body2" color="rgba(255,255,255,0.8)">Invited By {hostName}</Typography>
        
      </SidebarHeader>

      <HostInfo>
        <Stack spacing={1}>
          <Stack direction="row" spacing={1}>
            <Typography variant="caption" color="rgba(255,255,255,0.6)">Host Name</Typography>
            <Typography variant="caption" color="white">{hostName}</Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Typography variant="caption" color="rgba(255,255,255,0.6)">Email</Typography>
            <Typography variant="caption" color="white">{hostEmail}</Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Typography variant="caption" color="rgba(255,255,255,0.6)">Phone Number</Typography>
            <Typography variant="caption" color="white">{hostPhone}</Typography>
          </Stack>
        </Stack>
      </HostInfo>

      <Typography variant="body2" color="white" fontWeight={600}>
        Event Details
      </Typography>

      <Panel spacing={2}>
        <PanelRow>
          <SvgIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.7)' }} viewBox="0 0 24 24">
            <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V8h14v11zM7 2h10v2H7V2z" />
          </SvgIcon>
          <Typography variant="body2" color="white">{eventDate}</Typography>
        </PanelRow>
        <PanelRow>
          <SvgIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.7)' }} viewBox="0 0 24 24">
            <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0-6a1 1 0 0 1 1 1v2h-2V3a1 1 0 0 1 1-1zm0 18a1 1 0 0 1 1 1v2h-2v-2a1 1 0 0 1 1-1zm10-8a1 1 0 0 1-1 1h-2v-2h2a1 1 0 0 1 1 1zM5 13H3a1 1 0 1 1 0-2h2v2z" />
          </SvgIcon>
          <Typography variant="body2" color="white">{eventTime}</Typography>
        </PanelRow>
        <PanelRow>
          <SvgIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.7)' }} viewBox="0 0 24 24">
            <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
          </SvgIcon>
          <Typography variant="body2" color="white">{eventLocation}</Typography>
        </PanelRow>

        {!isAccepted && !isDeclined && (
          <Stack direction="row" spacing={1} sx={{ width: '100%', justifyContent: 'space-between' }}>
            <PillButtonPrimary
              sx={{ flex: 1 }}
              onClick={() => {
                setIsAccepted(true);
                onAccept && onAccept();
              }}
            >
              Accept
            </PillButtonPrimary>
            <PillButtonSecondary
              sx={{ flex: 1 }}
              onClick={() => {
                setIsDeclined(true);
                onDecline && onDecline();
              }}
            >
              Decline
            </PillButtonSecondary>
          </Stack>
        )}

        {isDeclined && (
          <DeclinedPill disabled>Declined</DeclinedPill>
        )}

        {isAccepted && (
          <>
            <CompletedPill 
              disabled 
              sx={{ 
                color: showAccepted ? '#00ff00 !important' : 'rgba(255,255,255,0.9)',
                backgroundColor: showAccepted ? 'rgba(0, 40, 0, 0.95) !important' : 'rgba(255,255,255,0.08)',
                borderColor: showAccepted ? 'rgba(0, 40, 0, 0.95) !important' : 'rgba(255,255,255,0.16)',
                textShadow: showAccepted ? '0 0 8px rgba(0, 255, 0, 0.6)' : 'none',
                fontWeight: showAccepted ? 700 : 600,
                boxShadow: showAccepted ? 'inset 0 1px 0 rgba(0, 60, 0, 0.3), inset 0 -1px 0 rgba(0, 20, 0, 0.5)' : 'none',
                '&.Mui-disabled': {
                  color: showAccepted ? '#00ff00 !important' : 'rgba(255,255,255,0.9)',
                  backgroundColor: showAccepted ? 'rgba(0, 40, 0, 0.95) !important' : 'rgba(255,255,255,0.08)',
                  borderColor: showAccepted ? 'rgba(0, 40, 0, 0.95) !important' : 'rgba(255,255,255,0.16)',
                }
              }}
            >
              {showAccepted ? 'Accepted' : 'Completed'}
            </CompletedPill>
            <QRPanel>
              <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" fill="#BDBDBD"/>
                <rect x="14" y="3" width="7" height="7" fill="#BDBDBD"/>
                <rect x="3" y="14" width="7" height="7" fill="#BDBDBD"/>
                <rect x="14" y="14" width="3" height="3" fill="#BDBDBD"/>
                <rect x="18" y="18" width="3" height="3" fill="#BDBDBD"/>
              </svg>
              <Stack direction="row" spacing={1} sx={{ width: '100%', justifyContent: 'space-between' }}>
                <LightPill sx={{ flex: 1 }}>View Ticket</LightPill>
                <PillButtonSecondary sx={{ flex: 1 }}>Download</PillButtonSecondary>
                <PillButtonSecondary sx={{ flex: 1 }}>Print</PillButtonSecondary>
              </Stack>
            </QRPanel>
          </>
        )}
      </Panel>
    </SidebarCard>
  );
};

export default EventDetails;


