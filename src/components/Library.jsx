const Library = () => {
  const mockMedia = [
    { title: "The Matrix", size: "1.2 GB" },
    { title: "Inception", size: "900 MB" },
    { title: "Interstellar", size: "1.5 GB" },
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Cached Media Library</h2>
      <ul className="space-y-3">
        {mockMedia.map((m) => (
          <li key={m.title} className="bg-gray-800 p-4 rounded-lg flex justify-between">
            <span>{m.title}</span>
            <span className="text-sm text-gray-400">{m.size}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Library;
