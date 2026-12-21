const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const PATHS = {
    BUILD: path.join(__dirname, 'build', process.env.DEPLOY_TIMESTAMP || ''),
    LIB: path.join(__dirname, 'lib'),
    SOURCE: path.join(__dirname, 'src')
};

const config = {
    mode: 'production',
    entry: {
        main: [path.join(PATHS.SOURCE, 'index.js')]
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: 'babel-loader'
            },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    {
                        loader: 'postcss-loader',
                        options: { postcssOptions: { plugins: ['autoprefixer'] } }
                    },
                    'sass-loader'
                ]
            }
        ]
    },
    resolve: {
        alias: {
            lib: PATHS.LIB,
            src: PATHS.SOURCE
        },
        extensions: ['.js']
    },
    output: {
        filename: 'main.bundle.js',
        path: PATHS.BUILD,
        publicPath: '/joeandliana/'
    },
    plugins: [
        new MiniCssExtractPlugin({ filename: 'main.css' })
    ],
    performance: {
        hints: false
    }
};

module.exports = config;
