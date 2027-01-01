export type Style = google.maps.Data.StyleOptions & {
  hover?: google.maps.Data.StyleOptions
}

const palette = {
  slate: {
    50: '#F8FAFC',
    200: '#E2E8F0',
    500: '#64748B',
    900: '#0F172A',
  },
  violet: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6ff',
    300: '#c4b4ff',
    400: '#a684ff',
  },
  rose: {
    300: '#E5A1B3',
    400: '#B87989',
    500: '#FF4778',
    600: '#E11D48',
  },
  cyan: {
    50: '#ecfeff',
    100: '#cefafe',
    200: '#a2f4fd',
    300: '#53eafd',
    400: '#00d3f3',
    500: '#00b8db',
    600: '#0092b8',
    700: '#007595',
    800: '#005f78',
    900: '#104e64',
    950: '#053345',
  },
  yellow: {
    50: '#fefce8',
    100: '#fef9c2',
    200: '#fff085',
    300: '#ffdf20',
    400: '#fdc700',
    500: '#f0b100',
    600: '#d08700',
    700: '#a65f00',
    800: '#894b00',
    900: '#733e0a',
    950: '#432004',
  },
}

export const parentStyle: Style = {
  zIndex: 1,
  fillColor: palette.slate[500],
  strokeColor: palette.slate[500],
  fillOpacity: 0.25,
  strokeOpacity: 1,
  strokeWeight: 2,
  hover: {
    fillColor: palette.slate[900],
    strokeColor: palette.slate[900],
    fillOpacity: 0.30,
    strokeWeight: 4,
  },
}
export const parentStyleSatellite: Style = {
  ...parentStyle,
  fillColor: palette.cyan[200],
  strokeColor: palette.cyan[200],
  hover: {
    ...parentStyle.hover,
    fillColor: palette.cyan[100],
    strokeColor: palette.cyan[100],
  },
}

export const childStyle: Style = {
  zIndex: 2,
  fillColor: palette.rose[400],
  strokeColor: palette.rose[400],
  fillOpacity: 0.30,
  strokeOpacity: 1,
  strokeWeight: 1,
  hover: {
    zIndex: 102,
    fillColor: palette.rose[600],
    strokeColor: palette.rose[600],
    fillOpacity: 0.30,
    strokeWeight: 2,
  },
}
export const childStyleSatellite: Style = {
  ...childStyle,
  fillColor: palette.yellow[400],
  strokeColor: palette.yellow[400],
  hover: {
    ...childStyle.hover,
    fillColor: palette.rose[500],
    strokeColor: palette.rose[500],
  },
}
