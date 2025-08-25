const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const {
  wrapWithReanimatedMetroConfig,
} = require('react-native-reanimated/metro-config');

// Step 1: Get the default config
const defaultConfig = getDefaultConfig(__dirname);

// Step 2: Your custom config (add custom options here if needed)
const customConfig = {
  // Add any custom Metro configuration here
};

// Step 3: Merge the default and custom configs
const mergedConfig = mergeConfig(defaultConfig, customConfig);

// Step 4: Wrap with Reanimated config
module.exports = wrapWithReanimatedMetroConfig(mergedConfig);
