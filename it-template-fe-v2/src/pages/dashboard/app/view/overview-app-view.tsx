// @mui
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
// hooks
import { useAuthContext } from 'src/auth/hooks';
import { Typography } from '@mui/material';

// ----------------------------------------------------------------------

export default function OverviewAppView() {
  const { user } = useAuthContext();

  return (
    <Container>
      <Grid container spacing={3}>
        <Grid xs={12} md={8}>
        <Typography variant="body1">
              Hi {user?.name}, You&apos;re in Template View
            </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}
