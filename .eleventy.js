export default function(eleventyConfig) {
  // Копируем CSS, изображения и аудиофайлы в готовую сборку
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/audio"); // <--- Добавлено копирование аудио

  return {
    dir: {
      input: "src",
      output: "public", // Собираем именно в public
      includes: "_includes"
    }
  };
};
