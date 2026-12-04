import MuiSlider, { type SliderProps as MuiSliderProps } from '@mui/material/Slider'

export type SliderBaseProps = MuiSliderProps

/**
 * Themed slider (single value or range), with an optional value label (see `Slider` for a native range input).
 */
export const SliderBase = (props: SliderBaseProps) => <MuiSlider {...props} />
