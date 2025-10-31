const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure js files are treated as source code, not assets
config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'js');
config.resolver.sourceExts = [...new Set([...config.resolver.sourceExts, 'jsx', 'js'])];

module.exports = config;
