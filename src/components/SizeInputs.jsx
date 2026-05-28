import {Group, NumberInput} from '@mantine/core';

function SizeInputs({
  width,
  height,
  min,
  max,
  onWidthChange,
  onHeightChange,
  widthLabel,
  heightLabel,
}) {
  return (
    <Group gap="md">
      <NumberInput
        label={widthLabel}
        min={min}
        max={max}
        value={width}
        onChange={onWidthChange}
      />
      <NumberInput
        label={heightLabel}
        min={min}
        max={max}
        value={height}
        onChange={onHeightChange}
      />
    </Group>
  );
}

export default SizeInputs;
