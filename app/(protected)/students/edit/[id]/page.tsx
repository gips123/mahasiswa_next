import EditStudentPageContent from "@/app/(protected)/students/edit/[id]/components/edit-student-page-content";

type EditStudentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditStudentPage({ params }: EditStudentPageProps) {
  const { id } = await params;

  return <EditStudentPageContent id={id} />;
}
