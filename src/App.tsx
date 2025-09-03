import React from 'react';
import { Container, Stack } from '@mui/material';
import InvitationCard from './components/invitation-card/InvitationCard.tsx';

function App(): React.ReactElement {
  return (
    <Container maxWidth={false} disableGutters>
      <Stack direction="column" alignItems="stretch" justifyContent="flex-start" minHeight="100vh" spacing={0} sx={{ bgcolor: '#0f0f1a' }}>
        <InvitationCard />
      </Stack>
    </Container>
  );
}

export default App;


