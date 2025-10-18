const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-medium mb-2">Bandwidth Saved</h3>
          <p className="text-3xl font-bold text-green-400">2.4 GB</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-medium mb-2">Cached Videos</h3>
          <p className="text-3xl font-bold text-blue-400">18</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-medium mb-2">System Uptime</h3>
          <p className="text-3xl font-bold text-yellow-400">12h</p>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
