import {Group, NumberInput} from '@mantine/core';

export function selectInputOnFocus(event) {
  if (event.target instanceof HTMLInputElement) {
    event.target.select();
  }
}

function SizeInputs({
  width,
  height,
  min,
  max,
  widthLabel,
  heightLabel,
  onWidthChange,
  onHeightChange,
}) {
  return (
    <Group gap="md" justify="center">
      <NumberInput
        label={widthLabel}
        min={min}
        max={max}
        value={width}
        onChange={onWidthChange}
        onFocus={selectInputOnFocus}
      />
      <NumberInput
        label={heightLabel}
        min={min}
        max={max}
        value={height}
        onChange={onHeightChange}
        onFocus={selectInputOnFocus}
      />
    </Group>
  );
}

export default SizeInputs;
