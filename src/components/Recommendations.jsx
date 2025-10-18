const Recommendations = () => {
  const mockRecs = [
    { title: "Tenet", reason: "Because you watched Inception" },
    { title: "Dune", reason: "Because you liked Sci-Fi" },
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Your Recommendations</h2>
      <ul className="space-y-3">
        {mockRecs.map((r) => (
          <li key={r.title} className="bg-gray-800 p-4 rounded-lg">
            <p className="text-lg font-medium">{r.title}</p>
            <p className="text-sm text-gray-400">{r.reason}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Recommendations;
