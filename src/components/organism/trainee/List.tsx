import type { Trainee } from "./../../../types/TraineeTypes";

export default function List({ items, showForm }: { items: Trainee[], showForm: ()=> void }) {
  return (
    <>
    <button 
        className="bg-blue-600 text-white font-medium p-4 rounded-2xl hover:bg-blue-500 active:bg-blue-200 active:text-blue-700"
        onClick={()=>showForm()}
        >
          Add Trainee
        </button>
      <table className="table-auto md:table-fixed min-w-full border border-gray-200 rounded-lg overflow-hidden mt-10">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold">
              First Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold">
              Last Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Age</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">
              User Name
            </th>
          </tr>
        </thead>
        <tbody>
          {items.length <=0 && (
            <p>Belum ada Data, tambahkakn data!</p>
          )}
          {items.map((item, index) => (
            <tr key={index} className="border-t border-gray-200 even:bg-gray-50 hover:bg-gray-100 hover:text-black bg-green-600 text-black transition">
              <td className="px-4 py-2 text-sm">{item.firstName}</td>
              <td className="px-4 py-2 text-sm">{item.lastName}</td>
              <td className="px-4 py-2 text-sm">{item.age}</td>
              <td className="px-4 py-2 text-sm">{item.userName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
