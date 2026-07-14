function filterNotes(notes, searchTerm) {
  if (!searchTerm) return notes;

  return notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );
}
export default filterNotes;
