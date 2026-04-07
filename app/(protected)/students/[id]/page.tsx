type StudentDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudentDetailPage({ params }: StudentDetailPageProps) {
  const { id } = await params;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Student Detail</h1>
      <p className="mt-2 text-sm text-gray-600">Detail mahasiswa dengan ID: {id}</p>
    </main>
  );
}
