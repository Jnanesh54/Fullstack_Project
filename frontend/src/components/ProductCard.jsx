export default function ProductCard({ data, onEdit, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-white p-4 mb-3 rounded-3xl border border-slate-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <h3 className="font-semibold text-slate-900">{data.name}</h3>
        <p className="text-sm text-slate-600">Idx: {data.idx}</p>
        <p className="text-sm text-slate-500">Price: ₹{data.price}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(data)}
          className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-slate-700 transition hover:bg-slate-100"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(data._id)}
          className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-red-700 transition hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}