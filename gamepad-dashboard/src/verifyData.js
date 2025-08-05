// Data verification script
const gamepadData = require('./gamepad_data.json');

console.log('=== GAMEPAD DATA VERIFICATION ===');
console.log('📊 Total controllers:', gamepadData.length);

// Check data structure
const firstItem = gamepadData[0];
console.log('📋 Data fields:', Object.keys(firstItem));

// Check platform fields
const platformFields = ['PS5', 'Xbox S', 'PC', 'Nintendo Switch', 'Android', 'iOs'];
console.log('🎮 Platform fields found:', platformFields.filter(field => field in firstItem));

// Check platform compatibility counts
platformFields.forEach(platform => {
  const compatibleCount = gamepadData.filter(item => item[platform] === 'Yes').length;
  console.log(`📱 ${platform}: ${compatibleCount} controllers (${(compatibleCount/gamepadData.length*100).toFixed(1)}%)`);
});

// Check layouts
const layouts = [...new Set(gamepadData.map(item => item.Layout).filter(Boolean))];
console.log('🎯 Available layouts:', layouts);

// Check hall effect features
const hallEffectJoystick = gamepadData.filter(item => item['Hall Effect Joystick'] === 'Yes').length;
const hallEffectTrigger = gamepadData.filter(item => item['Hall Effect Trigger'] === 'Yes').length;
console.log(`⚙️ Hall Effect Joystick: ${hallEffectJoystick} controllers`);
console.log(`⚙️ Hall Effect Trigger: ${hallEffectTrigger} controllers`);

// Check polling rates
const pollingRates = gamepadData.map(item => item['Maximum Polling Rate [Hz]']).filter(rate => rate && rate > 0);
const avgPolling = pollingRates.reduce((sum, rate) => sum + rate, 0) / pollingRates.length;
console.log(`⚡ Average Polling Rate: ${avgPolling.toFixed(1)}Hz`);
console.log(`⚡ Polling Rate Range: ${Math.min(...pollingRates)}Hz - ${Math.max(...pollingRates)}Hz`);

// Sample controller names
console.log('🎮 Sample controllers:', gamepadData.slice(0, 5).map(item => item.Name));

module.exports = gamepadData;
