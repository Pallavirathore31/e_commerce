export default function Loader({ message = "Loading..." }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-transparent">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-full border-4 border-purple-300 border-t-purple-700 animate-spin" />
        <p className="text-sm text-gray-600">{message}</p>
      </div>
    </div>
  );
}


