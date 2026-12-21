const webpack = require('webpack');
const config = require('./webpack.config');

module.exports = Object.assign({}, config, {
    mode: 'development',
    entry: ['webpack-hot-middleware/client'].concat(config.entry.main),
    plugins: [new webpack.HotModuleReplacementPlugin()].concat(config.plugins),
    optimization: { emitOnErrors: false }
});
