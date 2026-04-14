export default async  function userProfile({ params }) {
     const { id } = await params;
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
    
    <h1 className="text-2xl font-bold text-gray-800 mb-4">
      User Profile
    </h1>

    <div className="bg-gray-50 p-4 rounded-lg border">
      <p className="text-gray-600 text-sm">User ID:</p>
      <p className="text-lg font-semibold text-yellow-900 mt-1">
        {id}
      </p>
    </div>

  </div>
</div>
  );
}