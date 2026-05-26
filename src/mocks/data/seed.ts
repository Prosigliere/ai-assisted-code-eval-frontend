import {
  EvaluateResponseDtoStatus,
  SubmissionStatus,
  type ChallengeDetailDto,
  type ChallengeDetailDtoReferenceRepository,
  type ChallengeDetailDtoReviewGuidelineMd,
  type ChallengeListItemDto,
  type EvaluateResponseDto,
  type ReportDto,
  type RubricScoresDto,
  type SubmissionDetailDto,
  type SubmissionDto,
  type UserDto,
} from '../../api/generated';

// ─── Types ───────────────────────────────────────────────────

export type Database = {
  users: UserDto[];
  challenges: ChallengeDetailDto[];
  submissions: Map<string, SubmissionDto[]>;
  reports: Map<string, ReportDto>;
};

// The backend spec defines referenceRepository/reviewGuidelineMd as type: object
// but they are actually strings at runtime. Cast to satisfy the generated types.
const asRefRepo = (v: string): ChallengeDetailDtoReferenceRepository =>
  v as unknown as ChallengeDetailDtoReferenceRepository;
const asGuideline = (v: string): ChallengeDetailDtoReviewGuidelineMd =>
  v as unknown as ChallengeDetailDtoReviewGuidelineMd;

// ─── Users ───────────────────────────────────────────────────

const users: UserDto[] = [
  {
    id: 'u1',
    email: 'admin@prosigliere.com',
    name: 'Admin',
    roleId: 1,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'u2',
    email: 'maria.santos@prosigliere.com',
    name: 'Maria Santos',
    roleId: 2,
    createdAt: '2026-01-05T00:00:00Z',
    updatedAt: '2026-01-05T00:00:00Z',
  },
  {
    id: 'u3',
    email: 'tom.becker@prosigliere.com',
    name: 'Tom Becker',
    roleId: 2,
    createdAt: '2026-01-09T00:00:00Z',
    updatedAt: '2026-01-09T00:00:00Z',
  },
  {
    id: 'u4',
    email: 'priya.nair@prosigliere.com',
    name: 'Priya Nair',
    roleId: 1,
    createdAt: '2026-01-12T00:00:00Z',
    updatedAt: '2026-01-12T00:00:00Z',
  },
];

// ─── Challenges ──────────────────────────────────────────────

const challenges: ChallengeDetailDto[] = [
  {
    id: 'c1',
    slug: 'senior-frontend-engineer',
    name: 'Senior Frontend Engineer',
    description:
      'Fix rendering bugs and add a filter feature to a React + TypeScript dashboard.',
    specialty: 'Frontend',
    codeRepository: 'https://github.com/prosigliere/challenge-frontend-senior',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-frontend-senior',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check component structure\n- Verify TypeScript usage',
    ),
    candidateCount: 3,
    averageScore: 76.0,
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'c2',
    slug: 'backend-engineer',
    name: 'Backend Engineer',
    description:
      'Build a REST API with authentication and rate limiting using Node.js.',
    specialty: 'Backend',
    codeRepository: 'https://github.com/prosigliere/challenge-backend',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-backend',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check REST conventions\n- Verify error handling',
    ),
    candidateCount: 2,
    averageScore: 66.5,
    createdAt: '2026-04-02T10:00:00Z',
  },
  {
    id: 'c3',
    slug: 'data-engineer',
    name: 'Data Engineer',
    description:
      'Design and implement an ETL pipeline for processing large CSV datasets.',
    specialty: 'Data',
    codeRepository: 'https://github.com/prosigliere/challenge-data',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-data',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check pipeline design\n- Verify data validation',
    ),
    candidateCount: 2,
    averageScore: 81.0,
    createdAt: '2026-04-03T10:00:00Z',
  },
  {
    id: 'c4',
    slug: 'mobile-developer',
    name: 'Mobile Developer',
    description:
      'Create a cross-platform mobile app with offline-first architecture.',
    specialty: 'Mobile',
    codeRepository: 'https://github.com/prosigliere/challenge-mobile',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-mobile',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check offline support\n- Verify cross-platform compatibility',
    ),
    candidateCount: 2,
    averageScore: null,
    createdAt: '2026-04-04T10:00:00Z',
  },
  {
    id: 'c5',
    slug: 'infrastructure-engineer',
    name: 'Infrastructure Engineer',
    description:
      'Set up CI/CD pipeline with Docker and Kubernetes deployment manifests.',
    specialty: 'Infra',
    codeRepository: 'https://github.com/prosigliere/challenge-infra',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-infra',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check Docker best practices\n- Verify K8s manifests',
    ),
    candidateCount: 2,
    averageScore: 78.0,
    createdAt: '2026-04-05T10:00:00Z',
  },
  {
    id: 'c6',
    slug: 'full-stack-developer',
    name: 'Full-stack Developer',
    description:
      'Build a real-time chat application with WebSocket support and message persistence.',
    specialty: 'Full-stack',
    codeRepository: 'https://github.com/prosigliere/challenge-fullstack',
    referenceRepository: asRefRepo(
      'https://github.com/prosigliere/solution-fullstack',
    ),
    reviewGuidelineMd: asGuideline(
      '## Review Guidelines\n\n- Check WebSocket implementation\n- Verify message persistence',
    ),
    candidateCount: 3,
    averageScore: 85.0,
    createdAt: '2026-04-06T10:00:00Z',
  },
];

// ─── Submissions (keyed by challengeId) ──────────────────────

const submissions = new Map<string, SubmissionDto[]>([
  [
    'c1',
    [
      {
        id: 's-u1',
        candidateName: 'John Smith',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/jsmith/prosigliere-frontend',
        status: SubmissionStatus.complete,
        score: 89,
        createdAt: '2026-04-14T09:00:00Z',
      },
      {
        id: 's-u2',
        candidateName: 'Emily Chen',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/echen/prosigliere-frontend',
        status: SubmissionStatus.in_progress,
        score: null,
        createdAt: '2026-04-14T10:00:00Z',
      },
      {
        id: 's-u3',
        candidateName: 'David Kim',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/dkim/prosigliere-frontend',
        status: SubmissionStatus.complete,
        score: 92,
        createdAt: '2026-04-14T11:00:00Z',
      },
    ],
  ],
  [
    'c2',
    [
      {
        id: 's-u4',
        candidateName: 'Sofia Rossi',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/srossi/prosigliere-backend',
        status: SubmissionStatus.complete,
        score: 58,
        createdAt: '2026-04-15T09:00:00Z',
      },
      {
        id: 's-u5',
        candidateName: 'James Wilson',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/jwilson/prosigliere-backend',
        status: SubmissionStatus.complete,
        score: 75,
        createdAt: '2026-04-15T10:00:00Z',
      },
    ],
  ],
  [
    'c3',
    [
      {
        id: 's-u6',
        candidateName: 'Aisha Patel',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/apatel/prosigliere-data',
        status: SubmissionStatus.complete,
        score: 81,
        createdAt: '2026-04-16T09:00:00Z',
      },
      {
        id: 's-u7',
        candidateName: 'Marcus Brown',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/mbrown/prosigliere-data',
        status: SubmissionStatus.pending,
        score: null,
        createdAt: '2026-04-16T10:00:00Z',
      },
    ],
  ],
  [
    'c4',
    [
      {
        id: 's-u8',
        candidateName: 'Lena Müller',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/lmuller/prosigliere-mobile',
        status: SubmissionStatus.in_progress,
        score: null,
        createdAt: '2026-04-17T09:00:00Z',
      },
      {
        id: 's-u9',
        candidateName: 'Carlos Garcia',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/cgarcia/prosigliere-mobile',
        status: SubmissionStatus.pending,
        score: null,
        createdAt: '2026-04-17T10:00:00Z',
      },
    ],
  ],
  [
    'c5',
    [
      {
        id: 's-u10',
        candidateName: 'Yuki Tanaka',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/ytanaka/prosigliere-infra',
        status: SubmissionStatus.complete,
        score: 78,
        createdAt: '2026-04-18T09:00:00Z',
      },
      {
        id: 's-u11',
        candidateName: 'Olivia Martinez',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/omartinez/prosigliere-infra',
        status: SubmissionStatus.pending,
        score: null,
        createdAt: '2026-04-18T10:00:00Z',
      },
    ],
  ],
  [
    'c6',
    [
      {
        id: 's-u12',
        candidateName: 'Daniel Lee',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/dlee/prosigliere-fullstack',
        status: SubmissionStatus.complete,
        score: 85,
        createdAt: '2026-04-19T09:00:00Z',
      },
      {
        id: 's-u13',
        candidateName: 'Anna Kowalski',
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/akowalski/prosigliere-fullstack',
        status: SubmissionStatus.pending,
        score: null,
        createdAt: '2026-04-19T10:00:00Z',
      },
      {
        id: 's-u14',
        candidateName: "Ryan O'Brien",
        candidateAvatarUrl: null,
        submissionRepo: 'https://github.com/robrien/prosigliere-fullstack',
        status: SubmissionStatus.pending,
        score: null,
        createdAt: '2026-04-19T11:00:00Z',
      },
    ],
  ],
]);

// ─── Reports (keyed by submissionId) ─────────────────────────

const reports = new Map<string, ReportDto>([
  [
    's-u1',
    {
      id: 'r-u1',
      summary:
        'Strong React fundamentals with excellent TypeScript usage. Component architecture is clean and well-organized. Minor improvements possible in error handling patterns.',
      rubricScore: {
        codeQuality: 90,
        architecture: 88,
        testingAndCoverage: 85,
        readability: 92,
        problemSolving: 89,
      },
      followUpQuestions: [
        'How would you optimize the dashboard for large datasets?',
        'Describe your approach to state management in complex React apps.',
        'How do you handle error boundaries in production?',
      ],
      createdAt: '2026-04-15T09:00:00Z',
      updatedAt: '2026-04-15T09:00:00Z',
    },
  ],
  [
    's-u3',
    {
      id: 'r-u3',
      summary:
        'Exceptional code quality and architecture. Demonstrates deep understanding of React patterns and TypeScript best practices. Testing coverage is comprehensive.',
      rubricScore: {
        codeQuality: 95,
        architecture: 93,
        testingAndCoverage: 90,
        readability: 91,
        problemSolving: 92,
      },
      followUpQuestions: [
        'Walk me through your component composition strategy.',
        'How would you approach micro-frontend architecture?',
        'What trade-offs did you consider for the state management approach?',
      ],
      createdAt: '2026-04-15T11:00:00Z',
      updatedAt: '2026-04-15T11:00:00Z',
    },
  ],
  [
    's-u4',
    {
      id: 'r-u4',
      summary:
        'Basic implementation with several areas for improvement. API design follows REST conventions but lacks proper error handling. Testing is minimal.',
      rubricScore: {
        codeQuality: 55,
        architecture: 60,
        testingAndCoverage: 45,
        readability: 65,
        problemSolving: 58,
      },
      followUpQuestions: [
        'How would you improve the error handling in your API?',
        'What authentication strategy would you use in production?',
        'How would you handle rate limiting at scale?',
      ],
      createdAt: '2026-04-16T09:00:00Z',
      updatedAt: '2026-04-16T09:00:00Z',
    },
  ],
  [
    's-u5',
    {
      id: 'r-u5',
      summary:
        'Solid backend implementation with good separation of concerns. Authentication is well-implemented. Could benefit from more comprehensive test coverage.',
      rubricScore: {
        codeQuality: 78,
        architecture: 80,
        testingAndCoverage: 65,
        readability: 75,
        problemSolving: 72,
      },
      followUpQuestions: [
        'How would you scale this API to handle 10x traffic?',
        'Describe your database indexing strategy.',
        'How do you approach API versioning?',
      ],
      createdAt: '2026-04-16T10:00:00Z',
      updatedAt: '2026-04-16T10:00:00Z',
    },
  ],
  [
    's-u6',
    {
      id: 'r-u6',
      summary:
        'Well-designed ETL pipeline with good error recovery. Data validation is thorough. Performance optimization for large datasets is impressive.',
      rubricScore: {
        codeQuality: 82,
        architecture: 85,
        testingAndCoverage: 78,
        readability: 80,
        problemSolving: 83,
      },
      followUpQuestions: [
        'How would you handle schema evolution in the pipeline?',
        'Describe your approach to data quality monitoring.',
        'How would you make this pipeline real-time?',
      ],
      createdAt: '2026-04-17T09:00:00Z',
      updatedAt: '2026-04-17T09:00:00Z',
    },
  ],
  [
    's-u10',
    {
      id: 'r-u10',
      summary:
        'Good CI/CD pipeline setup with proper Docker practices. Kubernetes manifests are well-structured. Could improve on monitoring and observability aspects.',
      rubricScore: {
        codeQuality: 76,
        architecture: 82,
        testingAndCoverage: 72,
        readability: 80,
        problemSolving: 78,
      },
      followUpQuestions: [
        'How would you implement blue-green deployments?',
        'Describe your approach to secrets management in K8s.',
        'How do you handle rollback scenarios?',
      ],
      createdAt: '2026-04-19T09:00:00Z',
      updatedAt: '2026-04-19T09:00:00Z',
    },
  ],
  [
    's-u12',
    {
      id: 'r-u12',
      summary:
        'Excellent full-stack implementation with real-time WebSocket support. Clean separation between frontend and backend. Good use of TypeScript throughout.',
      rubricScore: {
        codeQuality: 87,
        architecture: 88,
        testingAndCoverage: 80,
        readability: 85,
        problemSolving: 86,
      },
      followUpQuestions: [
        'How would you handle WebSocket reconnection strategies?',
        'Describe your approach to message ordering guarantees.',
        'How would you scale the real-time infrastructure?',
      ],
      createdAt: '2026-04-20T09:00:00Z',
      updatedAt: '2026-04-20T09:00:00Z',
    },
  ],
]);

// ─── Database ────────────────────────────────────────────────

export const db: Database = {
  users,
  challenges,
  submissions,
  reports,
};

export function resetDb(): void {
  db.users = structuredClone(users);
  db.challenges = structuredClone(challenges);

  db.submissions = new Map<string, SubmissionDto[]>();
  for (const [key, value] of submissions) {
    db.submissions.set(key, structuredClone(value));
  }

  db.reports = new Map<string, ReportDto>();
  for (const [key, value] of reports) {
    db.reports.set(key, structuredClone(value));
  }

  idCounter = 100;
}

// ─── Transform helpers ───────────────────────────────────────

export const toChallengeListItem = (
  c: ChallengeDetailDto,
): ChallengeListItemDto => ({
  id: c.id,
  slug: c.slug,
  name: c.name,
  description: c.description,
  specialty: c.specialty,
  candidateCount: c.candidateCount,
  averageScore: c.averageScore,
});

export const toSubmissionDetail = (s: SubmissionDto): SubmissionDetailDto => ({
  ...s,
  report: db.reports.get(s.id) ?? null,
});

// ─── Runtime helpers ─────────────────────────────────────────

let idCounter = 100;
export const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

export const findSubmissionById = (
  submissionId: string,
): { submission: SubmissionDto; challengeId: string } | undefined => {
  for (const [challengeId, subs] of db.submissions) {
    const submission = subs.find((s) => s.id === submissionId);
    if (submission) return { submission, challengeId };
  }
  return undefined;
};

export const generateReport = (_submissionId: string): ReportDto => {
  const rubricScore: RubricScoresDto = {
    codeQuality: Math.round(Math.random() * 40 + 60),
    architecture: Math.round(Math.random() * 40 + 60),
    testingAndCoverage: Math.round(Math.random() * 40 + 60),
    readability: Math.round(Math.random() * 40 + 60),
    problemSolving: Math.round(Math.random() * 40 + 60),
  };

  const now = new Date().toISOString();
  return {
    id: nextId('r'),
    summary:
      'Auto-generated evaluation complete. The submission demonstrates competency across evaluated dimensions with room for targeted improvement.',
    rubricScore,
    followUpQuestions: [
      'Can you walk me through your design decisions?',
      'How would you improve this solution given more time?',
      'What trade-offs did you consider?',
    ],
    createdAt: now,
    updatedAt: now,
  };
};

export const triggerEvaluation = (
  submissionId: string,
): EvaluateResponseDto => {
  const found = findSubmissionById(submissionId);
  if (!found)
    return {
      status: EvaluateResponseDtoStatus.error,
      message: 'Submission not found',
    };

  const { submission } = found;

  if (submission.status === SubmissionStatus.in_progress) {
    return {
      status: EvaluateResponseDtoStatus.error,
      message: 'Evaluation already in progress',
    };
  }

  submission.status = SubmissionStatus.in_progress;
  submission.score = null;

  setTimeout(() => {
    const result = findSubmissionById(submissionId);
    if (result && result.submission.status === SubmissionStatus.in_progress) {
      const report = generateReport(submissionId);
      db.reports.set(submissionId, report);

      const avg =
        (report.rubricScore.codeQuality +
          report.rubricScore.architecture +
          report.rubricScore.testingAndCoverage +
          report.rubricScore.readability +
          report.rubricScore.problemSolving) /
        5;

      result.submission.status = SubmissionStatus.complete;
      result.submission.score = Math.round(avg);
    }
  }, 3000);

  return {
    status: EvaluateResponseDtoStatus.started,
    message: 'Evaluation started successfully',
  };
};
