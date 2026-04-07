type EditStudentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditStudentPage({ params }: EditStudentPageProps) {
  const { id } = await params;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Edit Student</h1>
      <p className="mt-2 text-sm text-gray-600">Form edit mahasiswa dengan ID: {id}</p>
    </main>
  );
}
