type Props = {
  title: string;
  count: number;
};

function StatsCard({ title, count }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-2">{count}</p>
    </div>
  );
}

export default StatsCard;
