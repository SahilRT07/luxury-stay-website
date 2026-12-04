import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageStub from '../components/ui/PageStub';
import Button from '../components/ui/Button';
import { ROUTES } from '../data/navigation';

export default function RoomDetails() {
  const { slug } = useParams();

  return (
    <PageStub
      eyebrow="Room Details"
      title="Your Room"
      description={`This is the dynamic route for "${slug}". Room data and the full layout arrive with the rooms collection.`}
      phase="Phase 3"
      showHomeLink={false}
    >
      <Button to={ROUTES.rooms} variant="outline" icon={ArrowLeft} iconPosition="start">
        All rooms & suites
      </Button>
    </PageStub>
  );
}