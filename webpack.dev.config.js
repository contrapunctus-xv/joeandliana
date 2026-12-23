const webpack = require('webpack');
const config = require('./webpack.config');

module.exports = Object.assign({}, config, {
    mode: 'development',
    entry: ['webpack-hot-middleware/client'].concat(config.entry.main),
    output: Object.assign({}, config.output, { publicPath: '/joeandliana/' }),
    plugins: [new webpack.HotModuleReplacementPlugin()].concat(config.plugins),
    optimization: { emitOnErrors: false }
});
