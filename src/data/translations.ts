import type { Language } from '../context/LanguageContext';

export interface ProjectTranslation {
  description: string;
  fullDescription: string;
  contribution?: string;
  steps: string[];
}

export const PROJECT_TRANSLATIONS: Record<
  Language,
  Record<string, ProjectTranslation>
> = {
  en: {
    'bien-so-viet': {
      description: 'Vietnamese license plate detection and OCR',
      fullDescription:
        'Fine-tuned YOLO11n and CCT S v2 OCR for images, camera and video. Exported OCR to ONNX and added temporal consensus, quality checks, recognition history and CSV export through FastAPI and SQLite.',
      contribution: 'Personal project',
      steps: ['1. Camera Capture', '2. YOLO11n + ONNX OCR', '3. 3-Frame Consensus', '4. SQLite & CSV'],
    },
    zoneguard: {
      description: 'Vehicle tracking and restricted-zone alerts',
      fullDescription:
        'Fine-tuned a five-class YOLO11 detector and combined ByteTrack with polygon zones, dwell-time confirmation and duplicate-alert control. Built a dashboard with evidence snapshots, session history and CSV/JSON exports.',
      contribution: 'Personal project',
      steps: ['1. Polygon Zone', '2. ByteTrack + Dwell', '3. Anti-Dup Alert', '4. Snapshot Export'],
    },
    'uth-library-rag': {
      description: 'Library search and source-grounded RAG',
      fullDescription:
        'Contributed hybrid retrieval, Qwen3 answers with source citations, metadata ingestion and follow-up search to the team project. Added embedding fine-tuning, ONNX export and retrieval evaluation; the candidate embedding remains experimental.',
      contribution: 'Team contribution',
      steps: ['1. Student Query', '2. Hybrid Retrieval', '3. Qwen3 + Citations', '4. nDCG@5 Eval'],
    },
    'traffic-lens': {
      description: 'Five-class vehicle tracking and counting',
      fullDescription:
        'Fine-tuned YOLO11n on VisDrone and integrated ByteTrack for directional line-crossing counts. Built a video dashboard with annotated output, progress, cancellation and downloadable statistics. Academic prototype with camera-specific tracking limitations.',
      contribution: 'Personal project',
      steps: ['1. VisDrone Detect', '2. Directional Line', '3. 5-Class Tally', '4. Video Stats Export'],
    },
    tcsa: {
      description: 'Vietnamese toxic-comment classification',
      fullDescription:
        "Implemented the Naive Bayes module in a team coursework project using Vietnamese text preprocessing, TF-IDF and class-imbalance handling on ViHSD. Compared classification results with the team's MLP module.",
      contribution: 'Team contribution',
      steps: ['1. VN Comments', '2. TF-IDF + NB', '3. NB vs MLP Eval', '4. Toxic Quarantine'],
    },
    'aura-retinal': {
      description: 'Retinal screening application prototype',
      fullDescription:
        'Contributed AI service integration, dashboards and backend workflows to a team retinal-screening project. Connected the web application to a Python FastAPI analysis service. Academic prototype; not clinically validated.',
      contribution: 'Team contribution',
      steps: ['1. Fundus Upload', '2. FastAPI Service', '3. Retinal Scan ROI', '4. Screening Report'],
    },
    'traffic-signs': {
      description: 'Team coursework: YOLO detection with HOG/HSV features and SVM classification.',
      fullDescription:
        'Contributed to a team computer vision project combining a single-class YOLO detector, image preprocessing, HOG/HSV features and an SVM classifier for Vietnamese traffic signs.',
      contribution: 'Team contribution',
      steps: ['1. YOLO Crop', '2. Preprocessing', '3. HOG + HSV', '4. SVM Classification'],
    },
    carrental: {
      description: 'Full-stack car rental web application',
      fullDescription:
        'A complete car rental management system with user authentication, vehicle browsing, booking management, and admin dashboard. Built with PHP, MySQL, JavaScript and HTML/CSS.',
      steps: ['1. Login & Browse', '2. Select Dates', '3. PHP + MySQL', '4. Admin Approval'],
    },
    hydromate: {
      description: 'Android water tracking mobile app',
      fullDescription:
        'A mobile application designed to help users track their daily water intake and maintain healthy hydration habits. Built with Kotlin for Android platform.',
      steps: ['1. Hydration Log', '2. +250ml Compose', '3. Room DB Sync', '4. 2L Daily Goal'],
    },
    'pod-booking': {
      description: 'Hourly pod room booking with VNPay & Google Calendar',
      fullDescription:
        'Pod room booking management system supporting pod availability browsing, hourly reservations, VNPay sandbox payment confirmation, Google Calendar event sync, and Django admin panel.',
      steps: ['1. Select Pod & Hours', '2. VNPay Payment', '3. Google Calendar Sync', '4. Confirmed'],
    },
  },
  vi: {
    'bien-so-viet': {
      description: 'Nhận diện và đọc biển số xe Việt Nam (OCR)',
      fullDescription:
        'Fine-tune YOLO11n và CCT S v2 OCR cho ảnh, camera và video. Xuất OCR sang ONNX, bổ sung đồng thuận đa khung hình (temporal consensus), kiểm tra chất lượng, lưu lịch sử nhận diện và xuất CSV qua FastAPI và SQLite.',
      contribution: 'Dự án cá nhân',
      steps: ['1. Thu ảnh Camera', '2. YOLO11n + ONNX OCR', '3. Đồng thuận 3 khung', '4. SQLite & CSV'],
    },
    zoneguard: {
      description: 'Theo dõi phương tiện và cảnh báo vùng cấm',
      fullDescription:
        'Fine-tune bộ phát hiện YOLO11 5 lớp, kết hợp ByteTrack với vùng cấm đa giác, xác nhận thời gian dừng (dwell-time) và chống lặp cảnh báo. Xây dựng dashboard lưu ảnh bằng chứng, lịch sử phiên và xuất CSV/JSON.',
      contribution: 'Dự án cá nhân',
      steps: ['1. Vùng cấm đa giác', '2. ByteTrack + Dwell', '3. Chống lặp cảnh báo', '4. Ảnh & CSV/JSON'],
    },
    'uth-library-rag': {
      description: 'Tìm kiếm thư viện và RAG có trích dẫn nguồn',
      fullDescription:
        'Đóng góp tìm kiếm lai (hybrid retrieval), trả lời Qwen3 kèm trích dẫn nguồn, nạp metadata và tìm kiếm nối tiếp cho dự án nhóm. Thử nghiệm fine-tune embedding, xuất ONNX và đánh giá truy xuất (embedding vẫn ở mức thử nghiệm).',
      contribution: 'Đóng góp nhóm',
      steps: ['1. Câu hỏi sinh viên', '2. Tìm kiếm lai', '3. Qwen3 + Nguồn', '4. Đánh giá nDCG@5'],
    },
    'traffic-lens': {
      description: 'Theo dõi và đếm 5 loại phương tiện giao thông',
      fullDescription:
        'Fine-tune YOLO11n trên VisDrone và tích hợp ByteTrack đếm xe qua vạch định hướng. Xây dựng video dashboard có video gắn nhãn, thanh tiến độ, hủy tác vụ và tải thống kê. Nguyên mẫu học thuật còn giới hạn theo góc camera.',
      contribution: 'Dự án cá nhân',
      steps: ['1. Nhận diện VisDrone', '2. Vạch đếm 2 chiều', '3. Thống kê 5 lớp xe', '4. Tải báo cáo'],
    },
    tcsa: {
      description: 'Phân loại bình luận độc hại tiếng Việt',
      fullDescription:
        'Cài đặt module Naive Bayes trong đồ án nhóm với tiền xử lý văn bản tiếng Việt, TF-IDF và xử lý mất cân bằng lớp trên tập ViHSD. Đối chiếu kết quả phân loại với module MLP của nhóm.',
      contribution: 'Đóng góp nhóm',
      steps: ['1. Bình luận tiếng Việt', '2. TF-IDF + NB', '3. So sánh NB vs MLP', '4. Chặn độc hại'],
    },
    'aura-retinal': {
      description: 'Nguyên mẫu ứng dụng hỗ trợ sàng lọc võng mạc',
      fullDescription:
        'Đóng góp tích hợp dịch vụ AI, giao diện dashboard và luồng backend cho dự án nhóm sàng lọc ảnh võng mạc, kết nối web với dịch vụ phân tích Python FastAPI. Nguyên mẫu học thuật; chưa kiểm chứng lâm sàng.',
      contribution: 'Đóng góp nhóm',
      steps: ['1. Tải ảnh võng mạc', '2. Dịch vụ FastAPI', '3. Quét vùng quan tâm', '4. Báo cáo sàng lọc'],
    },
    'traffic-signs': {
      description: 'Đồ án nhóm: YOLO phát hiện biển báo kết hợp đặc trưng HOG/HSV và phân loại SVM.',
      fullDescription:
        'Đóng góp cho đồ án Thị giác máy tính kết hợp bộ phát hiện YOLO một lớp, tiền xử lý ảnh, trích xuất đặc trưng HOG/HSV và bộ phân loại SVM cho biển báo giao thông Việt Nam.',
      contribution: 'Đóng góp nhóm',
      steps: ['1. Cắt ROI YOLO', '2. Tiền xử lý CLAHE', '3. Đặc trưng HOG/HSV', '4. Phân loại SVM'],
    },
    carrental: {
      description: 'Ứng dụng web cho thuê xe tự lái full-stack',
      fullDescription:
        'Hệ thống quản lý thuê xe đầy đủ với xác thực người dùng, duyệt danh sách xe, quản lý đặt xe và bảng điều khiển quản trị. Xây dựng bằng PHP, MySQL, JavaScript và HTML/CSS.',
      steps: ['1. Đăng nhập & chọn xe', '2. Chọn ngày thuê', '3. PHP + MySQL', '4. Duyệt đơn'],
    },
    hydromate: {
      description: 'Ứng dụng Android theo dõi lượng nước uống',
      fullDescription:
        'Ứng dụng di động hỗ trợ người dùng theo dõi lượng nước uống hàng ngày và duy trì thói quen uống nước lành mạnh. Phát triển bằng Kotlin, Jetpack Compose và Room Database.',
      steps: ['1. Ghi nhận uống nước', '2. +250ml Compose', '3. Lưu Room DB', '4. Mục tiêu 2L/ngày'],
    },
    'pod-booking': {
      description: 'Hệ thống đặt phòng Pod theo giờ tích hợp VNPay & Google Calendar',
      fullDescription:
        'Hệ thống quản lý đặt phòng Pod hỗ trợ xem trạng thái phòng trống, đặt phòng theo khung giờ, thanh toán qua VNPay Sandbox, đồng bộ lịch hẹn Google Calendar và trang quản trị Django.',
      steps: ['1. Chọn Pod & giờ', '2. Thanh toán VNPay', '3. Đồng bộ Google Calendar', '4. Xác nhận đặt'],
    },
  },
};

export const UI_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Projects',
      about: 'About',
      tech: 'Stack',
      experience: 'Journey',
      contact: 'Contact',
      hire: 'Hire / Intern',
      menu: 'Menu',
      close: 'Close',
      openNavAria: 'Open navigation',
      closeNavAria: 'Close navigation',
      switchLangAria: 'Switch language to Vietnamese',
    },
    marquee: [
      'Applied AI Engineering',
      'Vietnamese OCR & YOLO11',
      'Source-Grounded RAG',
      'ByteTrack Vehicle Analytics',
      'PyTorch & ONNX Runtime',
      'FastAPI & React Systems',
      'Reproducible Model Evaluation',
    ],
    hero: {
      kicker: 'Aspiring AI Engineer • Software Developer · UTH Ho Chi Minh City',
      nameLine: 'NGUYEN VIET DUNG',
      rolePrefix: 'APPLIED AI',
      roleAccent: 'ENGINEER.',
      lead: 'Building AI applications from data to working demos: Vietnamese license plate OCR, vehicle tracking, restricted-zone alerts, and source-grounded library RAG — backed by model fine-tuning, evaluation, and practical software engineering.',
      ctaProjects: 'Explore Project Demos',
      ctaAbout: 'About & Metrics',
      ctaContact: 'Contact Me',
      statProjects: 'Projects',
      statAi: 'AI & RAG',
      statLangs: 'Languages',
      scrollCue: 'Scroll to animated project demos',
      domainTips: {
        CV: 'YOLO11 · Vietnamese OCR',
        RG: 'Qdrant Hybrid RAG · Qwen3',
        ML: 'PyTorch · ONNX · Evaluation',
        FS: 'FastAPI · SQLite · React',
      },
    },
    projects: {
      eyebrow: '[SELECTED AI & SOFTWARE DEMOS — HOVER OR CLICK TO WATCH] ↴',
      heading: 'Projects & Contributions',
      filters: {
        all: 'All Work',
        'cv-ai': 'Vision & ML',
        rag: 'LLM & RAG',
        software: 'Software & Coursework',
      },
      dragHint: 'Use ← → arrows, drag cards, or expand any demo',
      archiveTitle: 'More Software & Coursework',
      archiveBadge: 'Interactive Demos',
      watchDemo: 'Watch Demo',
      hideDemo: 'Hide Demo',
      watchFullDemo: 'Watch Full Demo',
      expandFullView: 'Expand Full View',
      viewSource: 'View Source on GitHub',
      viewSourceShort: 'View Source',
      privateRepo: 'GitHub (Private Repository)',
      privateShort: 'GitHub (Private)',
      liveDemo: 'Open Live Demo',
      repo: 'Repo',
      sourceUnavailable: 'Source unavailable',
      storyboardPrefix: 'Interactive Storyboard',
      footerNote: (count: number) =>
        `All ${count} projects include tailored animated storyboard demos & explicit attribution.`,
      browseAll: 'Browse All on GitHub',
      modalFallback: 'Project Demo',
    },
    about: {
      eyebrow: '02 // Profile & Engineering Philosophy',
      manifestoLead: "I'm Nguyen Viet Dung — an IT student at UTH building ",
      hl1: 'computer vision & OCR',
      manifestoMid1: ' systems, ',
      hl2: 'source-grounded RAG',
      manifestoMid2: ' pipelines, and ',
      hl3: 'evaluated FastAPI demos',
      manifestoEnd: ' that hold up beyond a single prototype.',
      p1Before: "I'm developing toward an ",
      p1Role: 'AI Engineer',
      p1Mid: ' role at the ',
      p1School: 'University of Transport Ho Chi Minh City (UTH)',
      p1After:
        '. My work pairs model fine-tuning and evaluation (mAP, precision/recall, character error rate, nDCG@5) with the software needed to inspect and deploy them.',
      p2Before: 'I connect ONNX and PyTorch inference to ',
      p2Stack: 'FastAPI, SQL/vector databases, and React dashboards',
      p2After:
        ', keep reproducible evidence in repositories, and clearly document where academic prototypes still require field validation.',
      metrics: [
        {
          label: 'Shipped & Contributed',
          note: 'Computer vision, RAG, web, mobile & backend repositories',
        },
        {
          label: 'Applied AI & RAG',
          note: 'YOLO11 detectors, OCR pipelines, ByteTrack & Qdrant search',
        },
        {
          label: 'Tools in Practice',
          note: 'PyTorch, ONNX Runtime, FastAPI, React, Docker & SQL',
        },
        {
          label: 'B.Sc. IT @ UTH',
          note: 'University of Transport Ho Chi Minh City — 2023 to Present',
        },
      ],
    },
    tech: {
      eyebrow: '03 // Technical Matrix & Evidence',
      heading: 'Stack Applied in Practice',
      subtitle:
        'Every listed tool is backed by shipped personal projects, team coursework, or measurable evaluation experiments.',
      toolsUnit: 'Tools',
      categories: {
        ai: { label: 'ML & Computer Vision', scope: 'Detection, OCR, tracking & ONNX export' },
        llm: { label: 'LLM & Retrieval', scope: 'Hybrid search, citations & nDCG eval' },
        languages: { label: 'Languages', scope: 'Applied scripting, systems & web' },
        backend: { label: 'Backend & Data', scope: 'Inference APIs & relational storage' },
        frontend: { label: 'Frontend', scope: 'Interactive dashboards & web UI' },
        tools: { label: 'Workflow & Tooling', scope: 'Containers, notebooks & version control' },
      },
      evidenceTitle: 'Recently Applied in Projects',
      evidenceTag: 'Repository Evidence',
      evidencePrefix: 'Evidence',
      evidenceLink: 'View project evidence ↗',
      highlights: [
        {
          title: 'Training & evaluation',
          description:
            'Fine-tuning detectors and OCR, separating train/validation/test data, comparing baselines, and reading mAP, precision/recall and character error rate.',
        },
        {
          title: 'Computer vision pipelines',
          description:
            'Combining detection, tracking, temporal consensus and polygon rules, then connecting inference to APIs, storage and reviewable evidence.',
        },
        {
          title: 'Retrieval & grounded answers',
          description:
            'Applying chunking, hybrid search and source citations; experimenting with embedding fine-tuning and measuring retrieval with nDCG@5.',
        },
      ],
    },
    experience: {
      eyebrow: '04 // Journey & Foundation',
      heading: 'Education & Experience',
      subtitle:
        'Learning AI engineering by shipping end-to-end prototypes, contributing to team repositories, and grounding software in solid computer science fundamentals.',
      educationKind: 'Education',
      educationSchool: 'University of Transport Ho Chi Minh City (UTH)',
      educationDegree: 'Bachelor of Information Technology',
      educationPeriod: '2023 - Present',
      educationDesc:
        'Studying Information Technology, combining software engineering and databases with applied machine learning, computer vision and a library RAG project during the Enterprise Semester.',
      items: [
        {
          kind: 'Self-directed',
          period: '2023 - Present',
          title: 'Personal Projects',
          subtitle: 'Self-directed',
          description:
            'Building Python computer vision applications for license plate recognition, vehicle tracking and restricted-zone alerts, from dataset preparation and fine-tuning to APIs and dashboards.',
        },
        {
          kind: 'University Coursework',
          period: '2023 - Present',
          title: 'Academic Projects',
          subtitle: 'University Coursework',
          description:
            'Team contributions across Vietnamese text classification, traffic sign recognition, retinal-screening software and the UTH Library Assistant. Recent work covers grounded RAG, metadata pipelines and experimental embedding evaluation.',
        },
      ],
      internshipEyebrow: 'Looking Forward // Open to Internships',
      internshipTitle: 'Ready for AI Engineer Internship Opportunities',
      internshipBody:
        'Seeking a team where I can apply Python, computer vision, and RAG, learn from experienced engineers, and ship reliable AI features backed by clear evaluation.',
      internshipCta: 'Get in Touch',
      internshipGoals: [
        'Computer Vision & Vietnamese OCR pipelines',
        'LLM Applications & source-grounded RAG systems',
        'Reproducible Model Evaluation (mAP, CER, nDCG@5)',
        'Full-stack AI Engineering with Python, FastAPI & React',
      ],
    },
    contact: {
      eyebrow: '05 // Direct Dispatch & Contact',
      headlinePrefix: "Let's Build Something ",
      headlineAccent: 'Meaningful',
      headlineSuffix: '.',
      lead: "Whether it's an AI Engineer internship, a computer vision / RAG collaboration, or a software engineering build — reach out directly.",
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      copiedSr: 'Email address copied to clipboard',
      footerNav: 'Navigation',
      footerRepos: 'Selected Repositories',
      footerDirect: 'Direct Contact',
      footerDirectPitch:
        'Aspiring AI Engineer • Software Developer. Open to AI engineering internships & collaborative builds.',
      footerBase: 'Base & Availability',
      city: 'Ho Chi Minh City, Vietnam',
      university: 'University of Transport HCMC (UTH)',
      localTimeLabel: 'LOCAL TIME',
      backToTop: 'Back to Top',
      demoPreviewLabel: 'Project Demos ↗',
      copyright: (year: number, name: string) =>
        `© ${year} ${name} · Built with React, TypeScript & Tailwind`,
      shortcutHint: 'Press P · A · T · E · C to jump',
    },
  },
  vi: {
    skipToContent: 'Chuyển tới nội dung chính',
    nav: {
      projects: 'Dự án',
      about: 'Giới thiệu',
      tech: 'Công nghệ',
      experience: 'Hành trình',
      contact: 'Liên hệ',
      hire: 'Thực tập',
      menu: 'Menu',
      close: 'Đóng',
      openNavAria: 'Mở menu điều hướng',
      closeNavAria: 'Đóng menu điều hướng',
      switchLangAria: 'Chuyển ngôn ngữ sang tiếng Anh',
    },
    marquee: [
      'Kỹ sư AI Ứng dụng',
      'OCR Biển Số Việt & YOLO11',
      'RAG Trích Dẫn Nguồn',
      'Theo Dõi Xe ByteTrack',
      'PyTorch & ONNX Runtime',
      'Hệ Thống FastAPI & React',
      'Đánh Giá Mô Hình Tái Lập',
    ],
    hero: {
      kicker: 'Định hướng Kỹ sư AI • Lập trình viên Phần mềm · ĐH GTVT TP.HCM (UTH)',
      nameLine: 'NGUYỄN VIỆT DŨNG',
      rolePrefix: 'KỸ SƯ AI',
      roleAccent: 'ỨNG DỤNG.',
      lead: 'Xây dựng ứng dụng AI hoàn chỉnh từ dữ liệu đến demo chạy thực tế: OCR biển số xe Việt Nam, theo dõi phương tiện, cảnh báo vùng cấm và tìm kiếm thư viện RAG trích dẫn nguồn — dựa trên fine-tune, đánh giá mô hình và kỹ thuật phần mềm bài bản.',
      ctaProjects: 'Xem Demo Dự Án',
      ctaAbout: 'Giới Thiệu & Số Liệu',
      ctaContact: 'Liên Hệ Ngay',
      statProjects: 'Dự án',
      statAi: 'AI & RAG',
      statLangs: 'Ngôn ngữ',
      scrollCue: 'Cuộn xuống xem demo minh họa',
      domainTips: {
        CV: 'YOLO11 · OCR Biển số Việt',
        RG: 'Qdrant Hybrid RAG · Qwen3',
        ML: 'PyTorch · ONNX · Đánh giá mô hình',
        FS: 'FastAPI · SQLite · React',
      },
    },
    projects: {
      eyebrow: '[DỰ ÁN AI & PHẦN MỀM TIÊU BIỂU — RÊ CHUỘT HOẶC BẤM ĐỂ XEM DEMO] ↴',
      heading: 'Dự Án & Đóng Góp',
      filters: {
        all: 'Tất cả',
        'cv-ai': 'Thị giác & ML',
        rag: 'LLM & RAG',
        software: 'Phần mềm & Đồ án',
      },
      dragHint: 'Dùng phím ← →, kéo thẻ hoặc bấm mở rộng demo',
      archiveTitle: 'Phần Mềm & Đồ Án Môn Học Khác',
      archiveBadge: 'Demo Tương Tác',
      watchDemo: 'Xem Demo',
      hideDemo: 'Ẩn Demo',
      watchFullDemo: 'Xem Demo Toàn Cảnh',
      expandFullView: 'Phóng To Demo',
      viewSource: 'Xem Mã Nguồn GitHub',
      viewSourceShort: 'Mã Nguồn',
      privateRepo: 'GitHub (Kho Lưu Trữ Riêng Tư)',
      privateShort: 'GitHub (Riêng tư)',
      liveDemo: 'Mở Demo Trực Tuyến',
      repo: 'Repo',
      sourceUnavailable: 'Không có mã nguồn',
      storyboardPrefix: 'Minh họa tương tác',
      footerNote: (count: number) =>
        `Toàn bộ ${count} dự án đều có minh họa hoạt hình đúng luồng và ghi rõ vai trò đóng góp.`,
      browseAll: 'Xem Tất Cả Trên GitHub',
      modalFallback: 'Minh họa dự án',
    },
    about: {
      eyebrow: '02 // Hồ Sơ & Tư Duy Kỹ Thuật',
      manifestoLead: 'Tôi là Nguyễn Việt Dũng — sinh viên CNTT tại UTH xây dựng hệ thống ',
      hl1: 'thị giác máy tính & OCR',
      manifestoMid1: ', đường ống ',
      hl2: 'RAG trích dẫn nguồn',
      manifestoMid2: ', và ',
      hl3: 'demo FastAPI có đánh giá',
      manifestoEnd: ' vận hành ổn định vượt ra ngoài một bản thử nghiệm đơn lẻ.',
      p1Before: 'Tôi đang phát triển theo định hướng ',
      p1Role: 'Kỹ sư AI (AI Engineer)',
      p1Mid: ' tại ',
      p1School: 'Trường Đại học Giao thông Vận tải TP.HCM (UTH)',
      p1After:
        '. Công việc của tôi kết hợp giữa fine-tune & đánh giá mô hình (mAP, precision/recall, CER, nDCG@5) với phần mềm giúp kiểm chứng và đưa mô hình vào sử dụng.',
      p2Before: 'Tôi kết nối suy luận ONNX và PyTorch với ',
      p2Stack: 'FastAPI, cơ sở dữ liệu SQL/vector và dashboard React',
      p2After:
        ', lưu giữ đầy đủ kết quả đánh giá có thể tái lập trong repo và ghi nhận trung thực giới hạn của các nguyên mẫu học thuật.',
      metrics: [
        {
          label: 'Dự Án & Đóng Góp',
          note: 'Các kho mã nguồn về Thị giác máy tính, RAG, Web, Mobile & Backend',
        },
        {
          label: 'Hệ Thống AI & RAG',
          note: 'YOLO11, nhận diện OCR, theo dõi ByteTrack & tìm kiếm lai Qdrant',
        },
        {
          label: 'Công Cụ Thực Chiến',
          note: 'PyTorch, ONNX Runtime, FastAPI, React, Docker & SQL',
        },
        {
          label: 'Cử Nhân CNTT · UTH',
          note: 'Đại học Giao thông Vận tải TP.HCM — 2023 đến nay',
        },
      ],
    },
    tech: {
      eyebrow: '03 // Ma Trận Công Nghệ & Minh Chứng',
      heading: 'Công Nghệ Ứng Dụng Thực Tế',
      subtitle:
        'Mọi công cụ liệt kê đều đã được áp dụng trực tiếp trong dự án cá nhân, đồ án nhóm hoặc thực nghiệm có chỉ số đánh giá.',
      toolsUnit: 'Công cụ',
      categories: {
        ai: { label: 'Machine Learning & Thị Giác', scope: 'Phát hiện đối tượng, OCR, tracking & ONNX' },
        llm: { label: 'LLM & Truy Xuất (RAG)', scope: 'Tìm kiếm lai, trích dẫn & đo nDCG' },
        languages: { label: 'Ngôn Ngữ Lập Trình', scope: 'Python AI, backend & ứng dụng web/mobile' },
        backend: { label: 'Backend & Cơ Sở Dữ Liệu', scope: 'API suy luận & lưu trữ dữ liệu' },
        frontend: { label: 'Giao Diện (Frontend)', scope: 'Dashboard tương tác & giao diện web' },
        tools: { label: 'Công Cụ & Quy Trình', scope: 'Container, Colab & quản lý phiên bản' },
      },
      evidenceTitle: 'Gần Đây Ứng Dụng Trong Dự Án',
      evidenceTag: 'Minh Chứng Mã Nguồn',
      evidencePrefix: 'Minh chứng',
      evidenceLink: 'Xem minh chứng dự án ↗',
      highlights: [
        {
          title: 'Huấn luyện & Đánh giá',
          description:
            'Fine-tune bộ phát hiện và OCR, tách tập train/validation/test, so sánh baseline và đọc chỉ số mAP, precision/recall cùng tỷ lệ lỗi ký tự (CER).',
        },
        {
          title: 'Đường ống Thị giác máy tính',
          description:
            'Kết hợp phát hiện đối tượng, tracking, đồng thuận đa khung hình và luật vùng cấm đa giác, nối thẳng sang API, lưu trữ và bằng chứng đối soát.',
        },
        {
          title: 'Truy xuất & Trả lời có nguồn',
          description:
            'Áp dụng chunking, tìm kiếm lai và trích dẫn tài liệu gốc; thử nghiệm fine-tune embedding và đo chất lượng truy xuất bằng nDCG@5.',
        },
      ],
    },
    experience: {
      eyebrow: '04 // Hành Trình & Nền Tảng',
      heading: 'Học Vấn & Kinh Nghiệm',
      subtitle:
        'Học kỹ thuật AI thông qua việc hoàn thiện các ứng dụng thực tế, đóng góp vào dự án nhóm và xây dựng nền tảng khoa học máy tính vững chắc.',
      educationKind: 'Học vấn',
      educationSchool: 'Trường Đại học Giao thông Vận tải TP.HCM (UTH)',
      educationDegree: 'Cử nhân Công nghệ Thông tin',
      educationPeriod: '2023 - Hiện tại',
      educationDesc:
        'Theo học ngành Công nghệ Thông tin, kết hợp kỹ thuật phần mềm và cơ sở dữ liệu với học máy ứng dụng, thị giác máy tính và dự án RAG thư viện trong Học kỳ Doanh nghiệp.',
      items: [
        {
          kind: 'Tự nghiên cứu',
          period: '2023 - Hiện tại',
          title: 'Dự án Cá nhân',
          subtitle: 'Tự nghiên cứu & phát triển',
          description:
            'Xây dựng ứng dụng thị giác máy tính bằng Python cho nhận diện biển số xe, đếm phương tiện và cảnh báo vùng cấm — từ chuẩn bị dữ liệu, fine-tune đến API và dashboard.',
        },
        {
          kind: 'Đồ án Đại học',
          period: '2023 - Hiện tại',
          title: 'Dự án Học thuật & Nhóm',
          subtitle: 'Đồ án môn học & Học kỳ Doanh nghiệp',
          description:
            'Đóng góp nhóm ở các dự án phân loại văn bản tiếng Việt, nhận diện biển báo giao thông, phần mềm sàng lọc võng mạc và Trợ lý Thư viện UTH với RAG trích dẫn nguồn và đánh giá embedding.',
        },
      ],
      internshipEyebrow: 'Định Hướng Tiếp Theo // Tìm Kiếm Thực Tập',
      internshipTitle: 'Sẵn Sàng Cho Cơ Hội Thực Tập Kỹ Sư AI',
      internshipBody:
        'Mong muốn đồng hành cùng đội ngũ kỹ sư giàu kinh nghiệm để áp dụng Python, Thị giác máy tính và RAG vào các tính năng AI hữu ích, có đánh giá rõ ràng và nền tảng phần mềm tin cậy.',
      internshipCta: 'Trao Đổi Ngay',
      internshipGoals: [
        'Thị giác máy tính & đường ống OCR tiếng Việt',
        'Ứng dụng LLM & hệ thống RAG có trích dẫn nguồn',
        'Đánh giá mô hình tái lập (mAP, CER, nDCG@5)',
        'Kỹ thuật ứng dụng AI Full-stack với Python, FastAPI & React',
      ],
    },
    contact: {
      eyebrow: '05 // Kết Nối Trực Tiếp',
      headlinePrefix: 'Cùng Xây Dựng Điều ',
      headlineAccent: 'Ý Nghĩa',
      headlineSuffix: '.',
      lead: 'Dù là cơ hội thực tập Kỹ sư AI, hợp tác dự án thị giác máy tính / RAG hay trao đổi về kỹ thuật phần mềm — rất vui được kết nối với bạn.',
      sendEmail: 'Gửi Email',
      copyEmail: 'Sao Chép Email',
      copied: 'Đã Chép',
      copiedSr: 'Đã sao chép địa chỉ email vào bộ nhớ tạm',
      footerNav: 'Điều hướng',
      footerRepos: 'Dự án tiêu biểu',
      footerDirect: 'Liên hệ trực tiếp',
      footerDirectPitch:
        'Định hướng Kỹ sư AI • Lập trình viên Phần mềm. Sẵn sàng cho cơ hội thực tập và hợp tác dự án.',
      footerBase: 'Địa điểm & Thời gian',
      city: 'TP. Hồ Chí Minh, Việt Nam',
      university: 'ĐH Giao thông Vận tải TP.HCM (UTH)',
      localTimeLabel: 'GIỜ ĐỊA PHƯƠNG',
      backToTop: 'Về Đầu Trang',
      demoPreviewLabel: 'Xem Demo Dự Án ↗',
      copyright: (year: number, name: string) =>
        `© ${year} ${name} · Xây dựng với React, TypeScript & Tailwind`,
      shortcutHint: 'Nhấn P · A · T · E · C để chuyển mục nhanh',
    },
  },
} as const;
