export default function StatCard({ title, value, color }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200">
            <h2 className="text-gray-500 text-sm mb-2">
                {title}
            </h2>
            <p className={`text-3xl font-bold ${color}`}>
                {value}
            </p>
        </div>
    )
}