// components/AttendanceTable.tsx
interface Attendance {
  subject: string;
  date: string;
  status: string;
}

interface Props {
  attendance: Attendance[];
}

export default function AttendanceTable({ attendance }: Props) {
  if (!attendance.length)
    return <p className="text-gray-500">No attendance records available.</p>;

  return (
    <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="py-2 px-4">Subject</th>
          <th className="py-2 px-4">Date</th>
          <th className="py-2 px-4">Status</th>
        </tr>
      </thead>
      <tbody>
        {attendance.map((item, index) => (
          <tr
            key={index}
            className={index % 2 === 0 ? "bg-gray-100" : ""}
          >
            <td className="py-2 px-4">{item.subject}</td>
            <td className="py-2 px-4">{item.date}</td>
            <td
              className={`py-2 px-4 font-semibold ${
                item.status === "Present" ? "text-green-600" : "text-red-600"
              }`}
            >
              {item.status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
