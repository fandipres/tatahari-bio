// Warna dan font Tatahari. Setelah mengubah kelas di HTML:
// npx tailwindcss@3.4.17 -i tailwind.src.css -o assets/tailwind.css --minify
module.exports = {
  content: ['./*.html', './*/index.html'],
  darkMode: 'class',
  theme: { extend: {
    colors: {
      merek: { 50: '#EDF7F3', 100: '#D6EDE4', 200: '#AEDBCA', 300: '#7CC4AB', 400: '#4FBF97', 500: '#178A68', 600: '#0B6B4F', 700: '#095A43', 800: '#0A4735', 900: '#08382B' },
      gold: { 400: '#F2C063', 600: '#8A5A00' },
      api: '#12936B',
      kertas: '#F6F8F7',
      tinta: '#10201A',
      malam: '#0E1512',
      'kartu-malam': '#17211D',
    },
    fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'] },
  } },
}
