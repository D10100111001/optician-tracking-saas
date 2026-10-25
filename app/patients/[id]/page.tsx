import PatientDetail from './patient-detail';

export function generateStaticParams() {
  return [{ id: 'willie-jennie' }];
}

export default function PatientDetailPage() {
  return <PatientDetail />;
}
