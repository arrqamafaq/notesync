const NotesList = () => {
  return (
    <div className="w-full grid grid-cols-4 gap-8 p-6">
      {Array.from({ length: 24 }, (_, index) => (
        <div key={index} className=" bg-zinc-100 p-8">
          <h2 className="text-lg font-semibold">Note {index + 1}</h2>
          <p className="text-gray-600">This is a sample note content.</p>
        </div>
      ))}
    </div>
  );
};

export default NotesList;
