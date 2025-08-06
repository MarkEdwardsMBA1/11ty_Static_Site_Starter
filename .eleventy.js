const postcss = require('postcss');
const postcssConfig = require('./postcss.config.js');
const fs = require('fs');

module.exports = function(eleventyConfig) {
  // Copy static assets to output
  eleventyConfig.addPassthroughCopy("src/assets");
  
  // Watch CSS files for changes
  eleventyConfig.addWatchTarget("src/styles/");
  
  // Process CSS with PostCSS
  eleventyConfig.on('beforeBuild', async () => {
    const css = fs.readFileSync('src/styles/main.css', 'utf8');
    const result = await postcss(postcssConfig.plugins)
      .process(css, { from: 'src/styles/main.css', to: '_site/styles/main.css' });
    
    // Ensure the output directory exists
    if (!fs.existsSync('_site/styles')) {
      fs.mkdirSync('_site/styles', { recursive: true });
    }
    
    fs.writeFileSync('_site/styles/main.css', result.css);
  });
  
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};