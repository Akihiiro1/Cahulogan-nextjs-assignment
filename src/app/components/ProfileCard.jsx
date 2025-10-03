export default function ProfileCard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black to-gray-900 text-white">
      {/* Profile Card */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 max-w-xs w-full">
        
        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src="/profile.png"
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-gray-700 shadow-md hover:rotate-6 transition-transform duration-500"
          />
        </div>

        {/* Name & Description */}
        <div className="text-center mt-4">
          <h2 className="text-xl font-bold">Richard Cahulogan</h2>
          <p className="text-gray-400 mt-1">IT Student & Batak Magpa baby</p>
          <p className="text-yellow-400 font-medium mt-1">Age: 20</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg mt-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-center mb-4">My Skills</h3>
        <div className="flex justify-center flex-wrap gap-3">
          <span className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition-colors cursor-pointer">
            💻 Coding
          </span>
          <span className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition-colors cursor-pointer">
            🍳 Cooking
          </span>
          <span className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition-colors cursor-pointer">
            🎮 Playing
          </span>
        </div>
      </div>
    </div>
  );
}
