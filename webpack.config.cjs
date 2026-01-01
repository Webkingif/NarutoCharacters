const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ESLintPlugin = require("eslint-webpack-plugin");


module.exports = {
    mode: 'development', // change to 'production' for production builds
    entry: './src/index.js', // your main React file
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
        clean: true // removes old files in dist
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/, // handles JS and JSX files
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader'
                }
            },
            {
                test: /\.css$/i, // handles CSS imports
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.(png|jpg|gif|svg)$/i, // optional: images
                type: 'asset/resource'
            }
        ]
    },
    resolve: {
        extensions: ['.js', '.jsx'] // allows importing without extensions
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html', // path to your HTML template
            filename: 'index.html'
        }),
        new ESLintPlugin(),
    ],
    devServer: {
        static: {
            directory: path.resolve(__dirname, 'dist')
        },
        port: 3000,
        open: true,  // opens browser automatically
        hot: true    // hot module replacement
    }
};