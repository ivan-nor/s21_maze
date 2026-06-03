import {Text} from '@mantine/core';
import {useTranslation} from 'react-i18next';

function FormError({messageKey}) {
  const {t} = useTranslation();

  if (!messageKey) {
    return null;
  }

  return (
    <Text c="red" role="alert">
      {t(messageKey)}
    </Text>
  );
}

export default FormError;
