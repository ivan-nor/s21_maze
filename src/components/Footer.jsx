import {Container, Paper, Text, useMantineColorScheme} from '@mantine/core';

function Footer() {
  const {colorScheme} = useMantineColorScheme();

  return (
    <Container size="xl" mb={0} px={0}>
      <Paper
        withBorder
        p="md"
        bg={colorScheme === 'dark' ? '#22252b' : 'gray.1'}
        styles={{
          root: {
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          },
        }}
      >
        <Text ta="center" fw={600} fz="lg">
          Авторы проекта: collioma и carrotbo
        </Text>
      </Paper>
    </Container>
  );
}

export default Footer;
