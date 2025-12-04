type Props = {
  school: {
    id: number;
    name: string;
    address: string;
    city: string;
    image: string | null;
  };
};

export default function SchoolCard({ school }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {school.image && (
        <img
          src={`/schoolImages/${school.image}`}
          alt={school.name}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{school.name}</h3>
        <p className="text-sm text-gray-600">{school.address}</p>
        <p className="text-sm text-gray-600">{school.city}</p>
      </div>
    </div>
  );
}
