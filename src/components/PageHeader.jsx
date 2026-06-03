import {Link} from 'react-router-dom';
import {Box, Button, Title} from '@mantine/core';
import {useTranslation} from 'react-i18next';

function PageHeader({title, order = 2, size = 'h3'}) {
  const {t} = useTranslation();

  return (
    <Box
      w="100%"
      px="xl"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
      }}
    >
      <Title
        order={order}
        size={size}
        ta="center"
        m={0}
        style={{
          gridColumn: '1 / -1',
          gridRow: 1,
          justifySelf: 'center',
          maxWidth: 'calc(100% - 7rem)',
        }}
      >
        {title}
      </Title>
      <Button
        component={Link}
        to="/"
        variant="default"
        size="sm"
        style={{
          gridColumn: 3,
          gridRow: 1,
          justifySelf: 'end',
          flexShrink: 0,
        }}
      >
        {t('home.back')}
      </Button>
    </Box>
  );
}

export default PageHeader;
