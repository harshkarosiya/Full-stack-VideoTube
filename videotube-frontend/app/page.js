export default function HomePage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800">Welcome to VideoTube!</h1> <br/>
      <p className="mt-4 text-gray-600">Please <a href="/register" className="text-blue-600 underline">Register</a> to get started.</p>
    </div>
  );
}
