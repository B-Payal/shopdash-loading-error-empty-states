export default function EmptyState({ title }) {
  return (
    <tr>
      <td colSpan="4" className="text-center py-8 text-gray-500">
        {title}
      </td>
    </tr>
  );
}