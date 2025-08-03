import React from 'react';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { AppShell, Container } from '@mantine/core';
import FileManager from './components/FileManager';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/dropzone/styles.css';

function App() {
  return (
    <MantineProvider>
      <Notifications />
      <AppShell
        header={{ height: 60 }}
        padding="md"
      >
        <AppShell.Header>
          <Container size="lg" h={60} style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ margin: 0, color: '#228be6' }}>Dropbox Clone</h1>
          </Container>
        </AppShell.Header>
        
        <AppShell.Main>
          <Container size="lg">
            <FileManager />
          </Container>
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}

export default App;
