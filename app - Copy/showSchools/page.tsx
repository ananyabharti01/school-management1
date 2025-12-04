import SchoolCard from "@/components/SchoolCard";

async function getSchools() {
  const res = await fetch("http://localhost:3001/api/schools", {
    cache: "no-store",
  });
  return res.json();
}

export default async function ShowSchoolsPage() {
  const schools = await getSchools();

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Schools</h1>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {schools.map((s: any) => (
          <SchoolCard key={s.id} school={s} />
        ))}
      </div>
    </div>
  );
}
