export default function SkeletonCard({
  count = 4,
  type = "card"
}) {
  // For table rows (Customers page)
  if (type === "table") {
    return (
      <>
        {Array(count).fill(0).map((_, i) => (
          <tr key={i}>
            <td colSpan="4" className="px-6 py-4">
              <div className="animate-pulse h-6 bg-gray-200 rounded"></div>
            </td>
          </tr>
        ))}
      </>
    );
  }

  // Default: dashboard/product cards
  return (
    <>
      {Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse"
        >
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        </div>
      ))}
    </>
  );
}