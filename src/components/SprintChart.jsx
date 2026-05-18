import * as Recharts from "recharts";

export default function SprintChart({
    blockers, risks, actionItems
}) {
    const data = [
        {
            name: "Blockers",
            value: blockers,
        },
        {
            name: "Risks",
            value: risks,
        },
        {
            name: "Actions",
            value: actionItems,
        },
    ];

    return (
        <div
            className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-6">
                    Sprint Intelligence Metrics
                </h2>

                <div className="h-[300px]">
                    <Recharts.ResponsiveContainer width="100%" height="100%">
                        <Recharts.BarChart data={data}>
                            <Recharts.XAxis dataKey="name" />
                            <Recharts.YAxis allowDecimals={false} />
                            <Recharts.Tooltip />
                            <Recharts.Bar dataKey="value" fill="#4f46e5" radius={[10, 10, 0, 0]} />
                        </Recharts.BarChart>
                    </Recharts.ResponsiveContainer>
                </div>
            </div>
    )
}