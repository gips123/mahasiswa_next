import StudentDetailPageContent from "@/app/(protected)/students/detail/[id]/components/student-detail-page-content";

type StudentDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudentDetailPage({ params }: StudentDetailPageProps) {
  const { id } = await params;

  return <StudentDetailPageContent id={id} />;
}
