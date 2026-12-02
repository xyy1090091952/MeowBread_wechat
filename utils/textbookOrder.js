// Only change the display order. The dictionary index also serves as a saved selection.
function putN1First(textbooks) {
  return [...textbooks.filter(book => book.id === 'try_n1'),
    ...textbooks.filter(book => book.id !== 'try_n1')];
}

module.exports = { putN1First };
