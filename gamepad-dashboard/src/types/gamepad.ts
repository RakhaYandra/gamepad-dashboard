export interface GamepadData {
  Name: string;
  "Maximum Polling Rate [Hz]": number;
  "Input Lag Wired    [ms]": string;
  "Input Lag Dongle [ms]": string;
  "Input Lag Bluetooth [ms]": string;
  "Circ. Error [%]": string;
  "Circularity Error Calibrated [Avg. %] PC Only": string;
  "Face button (ABXY)": string;
  "Hall Effect Joystick": string;
  "Hall Effect Trigger": string;
  "Trigger Lock": string;
  "Gyroscope": string;
  "Audio Jack": string;
  "Anti-Friction Ring": string;
  "Dock Station": string;
  "Grip Texture": string;
  "Battery [claimed]": string;
  "Additional Button (back, upper button)": number | null;
  "Berat [gram]": string;
  "Layout": string;
  "PS5": string;
  "Xbox S": string;
  "PC": string;
  "Nintendo Switch": string;
  "Android": string;
  "iOs": string;
}

export interface ChartData {
  name: string;
  value: number;
  category?: string;
  [key: string]: any;
}

export interface FilterState {
  platform: string;
  layout: string;
  hallEffectJoystick: string;
  hallEffectTrigger: string;
  gyroscope: string;
  pollingRateMin: number;
  pollingRateMax: number;
}

export interface KPIData {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  description: string;
}
