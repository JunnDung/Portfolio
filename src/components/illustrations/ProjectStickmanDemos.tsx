import {
  BienSoVietStory,
  ZoneGuardStory,
  UthLibraryRagStory,
  TrafficLensStory,
  TcsaStory,
  AuraRetinalStory,
} from './FeaturedProjectDemos';
import {
  TrafficSignsStory,
  CarRentalStory,
  HydroMateStory,
  PodBookingStory,
} from './ArchiveProjectDemos';

export const PROJECT_STORY_STEPS: Record<string, string[]> = {
  'bien-so-viet': ['1. Camera Capture', '2. YOLO11n + ONNX OCR', '3. 3-Frame Consensus', '4. SQLite & CSV'],
  zoneguard: ['1. Polygon Zone', '2. ByteTrack + Dwell', '3. Anti-Dup Alert', '4. Snapshot Export'],
  'uth-library-rag': ['1. Student Query', '2. Hybrid Retrieval', '3. Qwen3 + Citations', '4. nDCG@5 Eval'],
  'traffic-lens': ['1. VisDrone Detect', '2. Directional Line', '3. 5-Class Tally', '4. Video Stats Export'],
  tcsa: ['1. VN Comments', '2. TF-IDF + NB', '3. NB vs MLP Eval', '4. Toxic Quarantine'],
  'aura-retinal': ['1. Fundus Upload', '2. FastAPI Service', '3. Retinal Scan ROI', '4. Screening Report'],
  'traffic-signs': ['1. YOLO Crop', '2. Preprocessing', '3. HOG + HSV', '4. SVM Classification'],
  carrental: ['1. Login & Browse', '2. Select Dates', '3. PHP + MySQL', '4. Admin Approval'],
  hydromate: ['1. Hydration Log', '2. +250ml Compose', '3. Room DB Sync', '4. 2L Daily Goal'],
  'pod-booking': ['1. Select Pod & Hours', '2. VNPay Payment', '3. Google Calendar Sync', '4. Confirmed'],
};

export function ProjectStickmanDemo({
  projectId,
  active,
}: {
  projectId: string;
  active: boolean;
}) {
  switch (projectId) {
    case 'bien-so-viet':
      return <BienSoVietStory active={active} />;
    case 'zoneguard':
      return <ZoneGuardStory active={active} />;
    case 'uth-library-rag':
      return <UthLibraryRagStory active={active} />;
    case 'traffic-lens':
      return <TrafficLensStory active={active} />;
    case 'tcsa':
      return <TcsaStory active={active} />;
    case 'aura-retinal':
      return <AuraRetinalStory active={active} />;
    case 'traffic-signs':
      return <TrafficSignsStory active={active} />;
    case 'carrental':
      return <CarRentalStory active={active} />;
    case 'hydromate':
      return <HydroMateStory active={active} />;
    case 'pod-booking':
      return <PodBookingStory active={active} />;
    default:
      return <BienSoVietStory active={active} />;
  }
}
