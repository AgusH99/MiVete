import { useEffect, useState } from 'react';
import PetsRoundedIcon from '@mui/icons-material/PetsRounded';
import {
  Alert,
  Box,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { getHealth } from './services/healthService.js';

function App() {
  const [health, setHealth] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let isMounted = true;

    getHealth()
      .then((data) => {
        if (isMounted) {
          setHealth({ loading: false, data, error: null });
        }
      })
      .catch(() => {
        if (isMounted) {
          setHealth({
            loading: false,
            data: null,
            error: 'No se pudo conectar con la API. Verificá que el backend esté iniciado.',
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const apiChip = health.loading
    ? { label: 'Conectando API', color: 'default' }
    : health.data
      ? { label: 'API conectada', color: 'success' }
      : { label: 'API desconectada', color: 'error' };

  return (
    <Box className="app-shell">
      <Container maxWidth="md">
        <Paper className="welcome-card" elevation={0}>
          <Stack spacing={3}>
            <Stack
              alignItems="center"
              direction="row"
              justifyContent="space-between"
              spacing={2}
            >
              <Stack alignItems="center" direction="row" spacing={1.5}>
                <Box className="brand-icon">
                  <PetsRoundedIcon aria-hidden="true" />
                </Box>
                <Box>
                  <Typography component="h1" variant="h5">
                    VetTurnos
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    Veterinaria Argentina
                  </Typography>
                </Box>
              </Stack>
              <Chip
                color={apiChip.color}
                label={apiChip.label}
                size="small"
                variant="outlined"
              />
            </Stack>

            <Box>
              <Typography color="primary.dark" fontWeight={600} variant="overline">
                Gestión veterinaria
              </Typography>
              <Typography component="h2" gutterBottom variant="h3">
                Una atención más organizada.
              </Typography>
              <Typography color="text.secondary" variant="body1">
                La plataforma de trabajo de Veterinaria Argentina se está
                preparando.
              </Typography>
            </Box>

            {health.error && <Alert severity="warning">{health.error}</Alert>}

            <Box className="stage-note">
              <Typography fontWeight={600} variant="body2">
                Etapa inicial
              </Typography>
              <Typography color="text.secondary" variant="body2">
                Frontend y API listos para continuar con los módulos de gestión.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
