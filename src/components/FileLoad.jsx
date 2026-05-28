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
    <Group align="flex-end" justify="center" wrap="nowrap" w="100%">
      <FileInput
        accept={accept}
        value={value}
        onChange={onFileChange}
        clearable
        placeholder={placeholder}
        w="100%"
        maw={500}
      />
      <Button onClick={onSubmit}>{submitLabel}</Button>
    </Group>
  );
}

export default FileLoad;
