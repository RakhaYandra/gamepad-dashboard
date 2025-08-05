import type { GamepadData, ChartData, FilterState } from '../types/gamepad';

export const parseNumericValue = (value: string | number): number => {
  if (typeof value === 'number') return value;
  if (!value || value === '-' || value === '') return 0;
  
  const parsed = parseFloat(value.toString().replace(/[^\d.-]/g, ''));
  return isNaN(parsed) ? 0 : parsed;
};

export const getInputLagData = (data: GamepadData[]): any[] => {
  return data.map(item => ({
    name: item.Name,
    wired: parseNumericValue(item["Input Lag Wired    [ms]"]),
    dongle: parseNumericValue(item["Input Lag Dongle [ms]"]),
    bluetooth: parseNumericValue(item["Input Lag Bluetooth [ms]"])
  })).filter(item => item.wired > 0 || item.dongle > 0 || item.bluetooth > 0);
};

export const getPollingRateData = (data: GamepadData[]): ChartData[] => {
  return data.map(item => ({
    name: item.Name,
    value: item["Maximum Polling Rate [Hz]"],
    category: item.Layout
  })).sort((a, b) => b.value - a.value);
};

export const getPlatformCompatibility = (data: GamepadData[]): ChartData[] => {
  const platforms = ['PS5', 'Xbox S', 'PC', 'Nintendo Switch', 'Android', 'iOs'];
  
  return platforms.map(platform => {
    const compatible = data.filter(item => item[platform as keyof GamepadData] === 'Yes').length;
    return {
      name: platform,
      value: compatible,
      percentage: Math.round((compatible / data.length) * 100)
    };
  });
};

export const getFeatureDistribution = (data: GamepadData[], feature: keyof GamepadData): ChartData[] => {
  const counts: { [key: string]: number } = {};
  
  data.forEach(item => {
    const value = item[feature] as string;
    if (value && value !== '-' && value !== '') {
      counts[value] = (counts[value] || 0) + 1;
    }
  });
  
  return Object.entries(counts).map(([name, value]) => ({
    name,
    value,
    percentage: Math.round((value / data.length) * 100)
  }));
};

export const filterGamepads = (data: GamepadData[], filters: FilterState): GamepadData[] => {
  return data.filter(item => {
    // Platform filter
    if (filters.platform !== 'all' && item[filters.platform as keyof GamepadData] !== 'Yes') {
      return false;
    }
    
    // Layout filter
    if (filters.layout !== 'all' && item.Layout !== filters.layout) {
      return false;
    }
    
    // Hall Effect Joystick filter
    if (filters.hallEffectJoystick !== 'all' && item["Hall Effect Joystick"] !== filters.hallEffectJoystick) {
      return false;
    }
    
    // Hall Effect Trigger filter
    if (filters.hallEffectTrigger !== 'all' && item["Hall Effect Trigger"] !== filters.hallEffectTrigger) {
      return false;
    }
    
    // Gyroscope filter
    if (filters.gyroscope !== 'all' && item.Gyroscope !== filters.gyroscope) {
      return false;
    }
    
    // Polling rate filter
    const pollingRate = item["Maximum Polling Rate [Hz]"];
    if (pollingRate < filters.pollingRateMin || pollingRate > filters.pollingRateMax) {
      return false;
    }
    
    return true;
  });
};

export const getTopPerformers = (data: GamepadData[], metric: 'polling' | 'lowLatency' = 'polling'): GamepadData[] => {
  if (metric === 'polling') {
    return [...data]
      .sort((a, b) => b["Maximum Polling Rate [Hz]"] - a["Maximum Polling Rate [Hz]"])
      .slice(0, 5);
  } else {
    return [...data]
      .filter(item => parseNumericValue(item["Input Lag Wired    [ms]"]) > 0)
      .sort((a, b) => parseNumericValue(a["Input Lag Wired    [ms]"]) - parseNumericValue(b["Input Lag Wired    [ms]"]))
      .slice(0, 5);
  }
};

export const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const getUniqueValues = (data: GamepadData[], field: keyof GamepadData): string[] => {
  const values = [...new Set(data.map(item => item[field] as string))]
    .filter(value => value && value !== '-' && value !== '');
  return values.sort();
};

export const processGamepadData = (data: GamepadData[]) => {
  return {
    pollingRate: getPollingRateData(data),
    inputLag: getInputLagData(data).map(item => ({
      name: item.name,
      value: item.wired || item.dongle || item.bluetooth || 0,
      category: 'Input Lag'
    })),
    platformCompatibility: getPlatformCompatibility(data),
    hallEffectJoystick: getFeatureDistribution(data, 'Hall Effect Joystick'),
    hallEffectTrigger: getFeatureDistribution(data, 'Hall Effect Trigger'),
    gyroscope: getFeatureDistribution(data, 'Gyroscope'),
    buttonType: getFeatureDistribution(data, 'Face button (ABXY)')
  };
};
