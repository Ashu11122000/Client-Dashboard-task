export default function ErrorState({ message }) {
  return (
    <div className="text-center py-20 text-red-600">
      <p>{message || "Something went wrong"}</p>
    </div>
  );
}
