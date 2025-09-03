import React from 'react';
import { Stack, Typography } from '@mui/material';
import { StyledCard, HeroSection, HeroImage, ContentSection, EventDetailsSection, TopBar } from './invitation-card.styles.ts';
import EventDetails from '../reusablecomponents/event-details/EventDetails.tsx';

export interface InvitationCardProps {
  heroImage?: string;
  eventTitle?: string;
  eventDescription?: string;
  hostName?: string;
  hostEmail?: string;
  hostPhone?: string;
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  onAccept?: () => void;
  onDecline?: () => void;
}

const InvitationCard: React.FC<InvitationCardProps> = ({
  heroImage = '/image1.png',
  eventTitle = 'Step Into Merlion Club - Unmatched Vibes, Nonstop Energy.',
  eventDescription = "Dance The Night Away On A Spacious Floor, Surrounded By Top-Tier Sound And Lighting That Create An Immersive Music Experience. With Chic Décor, A Genre-Spanning Playlist, And Nonstop Beats From Our DJs, This Isn't Just A Club - It's A Sensory Escape. Get Ready For Unforgettable Nights And Endless Fun!",
  hostName = 'Tom',
  hostEmail = 'tom@email.com',
  hostPhone = '+917389542654',
  eventDate = 'Sep 26, 2025',
  eventTime = '05:00 PM',
  eventLocation = 'Dubai',
  onAccept,
  onDecline,
}) => {
  return (
    <StyledCard>
      
      <HeroSection>
        <HeroImage src={heroImage} alt="Event Hero" />
      </HeroSection>

      <ContentSection>
        <Stack spacing={3} width="100%">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} width="100%">
            <Stack spacing={2} flex={1}>
              <Typography variant="h4" component="h2" color="white" fontWeight={700}>
                About Event
              </Typography>

              <Typography variant="h5" component="h3" color="white" fontWeight={600}>
                {eventTitle}
              </Typography>

              <Typography variant="body1" color="white">
                {eventDescription}
              </Typography>
              
              <Typography variant="body1" color="white">
                Dance The Night Away On A Spacious Floor, Surrounded By Top-Tier Sound And Lighting That Create An Immersive Music Experience.
              </Typography>
            </Stack>

            <EventDetailsSection>
              <EventDetails
                hostName={hostName}
                hostEmail={hostEmail}
                hostPhone={hostPhone}
                eventDate={eventDate}
                eventTime={eventTime}
                eventLocation={eventLocation}
                onAccept={onAccept}
                onDecline={onDecline}
              />
            </EventDetailsSection>
          </Stack>
        </Stack>
      </ContentSection>
    </StyledCard>
  );
};

export default InvitationCard;


