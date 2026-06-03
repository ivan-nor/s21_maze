import {Button, FileInput, Group} from '@mantine/core';

function FileLoad({
  accept,
  value,
  onFileChange,
  onSubmit,
  submitLabel,
  placeholder,
}) {
  return (
    <Group align="flex-end" justify="center" gap="md" wrap="wrap" w="100%" maw={500}>
      <FileInput
        accept={accept}
        value={value}
        onChange={onFileChange}
        clearable
        placeholder={placeholder}
        style={{flex: '1 1 12rem', minWidth: '12rem', maxWidth: '100%'}}
      />
      <Button onClick={onSubmit} style={{flexShrink: 0}}>
        {submitLabel}
      </Button>
    </Group>
  );
}

export default FileLoad;
