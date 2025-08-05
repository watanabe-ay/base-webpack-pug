const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const glob = require("glob");
const fs = require("fs");

const getPages = () => {
  const data = JSON.parse(fs.readFileSync("./src/pug/data/page.json"));
  const files = glob.sync("./src/pug/!(_)*.pug"); // ← ここで _ から始まるファイルを除外
  return files.map((file) => {
    const name = path.basename(file, ".pug");
    return new HtmlWebpackPlugin({
      filename: `${name}.html`,
      template: file,
      templateParameters: data,
    });
  });
};


module.exports = {
  entry: {
    main: "./src/js/main.js",
  },
  module: {
  rules: [
    {
      test: /\.pug$/,
      use: ["pug-loader"],
    },
    {
      test: /\.(png|jpe?g|gif|svg)$/i,
      type: "asset/resource",
      generator: {
        filename: "images/[name][ext]",
      },
    },
    {
      test: /\.json$/,
      type: "json",
    },
  ],
},

  plugins: [
    new CleanWebpackPlugin(),
    ...getPages(),
    new CopyWebpackPlugin({
      patterns: [{ from: "src/images", to: "images" }],
    }),
  ],
  resolve: {
    extensions: [".js"],
  },
};