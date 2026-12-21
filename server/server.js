const express = require('express');
const path = require('path');
const { renderFile } = require('pug');

const app = express();
let buildUrl;

if (!process.env.NODE_ENV) {
    const webpack = require('webpack');
    const devMiddleware = require('webpack-dev-middleware');
    const hotMiddleware = require('webpack-hot-middleware');
    const config = require('../webpack.dev.config');

    const compiler = webpack(config);
    app.use(devMiddleware(compiler, {
        publicPath: config.output.publicPath
    }));
    app.use(hotMiddleware(compiler));
    buildUrl = config.output.publicPath;
}
else if (process.env.NODE_ENV === 'production') {
    app.use(express.static('build'));
    buildUrl = '/';
}

const INDEX_PATH = path.resolve(__dirname, '../src/index.html.pug');
app.use((request, response) => {
    const layout = renderFile(INDEX_PATH, { __BUILD_URL__: buildUrl });
    response.send(layout);
});

app.listen(process.env.PORT || 8080);
