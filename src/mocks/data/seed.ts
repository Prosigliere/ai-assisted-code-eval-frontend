import type {
  ChallengeDto,
  EvaluationDto,
  InterviewQuestionDto,
  ReportDto,
  SubmissionDto,
  UserDto,
} from '../../api/generated';

// ─── Types ───────────────────────────────────────────────────

export type Database = {
  users: UserDto[];
  challenges: ChallengeDto[];
  submissions: SubmissionDto[];
  evaluations: Map<string, EvaluationDto>;
  reports: Map<string, ReportDto>;
  interviewQuestions: Map<string, InterviewQuestionDto[]>;
};

// ─── Users ───────────────────────────────────────────────────

const users: UserDto[] = [
  {
    id: 'u1',
    email: 'admin@prosigliere.com',
    name: 'Admin User',
    roleId: 1,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
];

// ─── Challenges ──────────────────────────────────────────────

const challenges: ChallengeDto[] = [
  {
    id: 'c1',
    userId: 'u1',
    name: 'Senior Frontend Engineer',
    description:
      'Fix rendering bugs and add a filter feature to a React + TypeScript dashboard.',
    tag: 'Frontend',
    challengeRepoUrl:
      'https://github.com/prosigliere/challenge-frontend-senior',
    referenceRepoUrl:
      'https://github.com/prosigliere/solution-frontend-senior',
    guidelineFilename: 'frontend-review-v3.md',
    specialty: 'Frontend',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'c2',
    userId: 'u1',
    name: 'Backend Engineer',
    description:
      'Build a REST API with authentication and rate limiting using Node.js.',
    tag: 'Backend',
    challengeRepoUrl: 'https://github.com/prosigliere/challenge-backend',
    referenceRepoUrl: 'https://github.com/prosigliere/solution-backend',
    guidelineFilename: 'backend-review-v2.md',
    specialty: 'Backend',
    createdAt: '2026-04-02T10:00:00Z',
    updatedAt: '2026-04-02T10:00:00Z',
  },
  {
    id: 'c3',
    userId: 'u1',
    name: 'Data Engineer',
    description:
      'Design and implement an ETL pipeline for processing large CSV datasets.',
    tag: 'Data',
    challengeRepoUrl: 'https://github.com/prosigliere/challenge-data',
    referenceRepoUrl: 'https://github.com/prosigliere/solution-data',
    guidelineFilename: 'data-review-v1.md',
    specialty: 'Data',
    createdAt: '2026-04-03T10:00:00Z',
    updatedAt: '2026-04-03T10:00:00Z',
  },
  {
    id: 'c4',
    userId: 'u1',
    name: 'Mobile Developer',
    description:
      'Create a cross-platform mobile app with offline-first architecture.',
    tag: 'Mobile',
    challengeRepoUrl: 'https://github.com/prosigliere/challenge-mobile',
    referenceRepoUrl: 'https://github.com/prosigliere/solution-mobile',
    guidelineFilename: 'mobile-review-v1.md',
    specialty: 'Mobile',
    createdAt: '2026-04-04T10:00:00Z',
    updatedAt: '2026-04-04T10:00:00Z',
  },
  {
    id: 'c5',
    userId: 'u1',
    name: 'Infrastructure Engineer',
    description:
      'Set up CI/CD pipeline with Docker and Kubernetes deployment manifests.',
    tag: 'Infra',
    challengeRepoUrl: 'https://github.com/prosigliere/challenge-infra',
    referenceRepoUrl: 'https://github.com/prosigliere/solution-infra',
    guidelineFilename: 'infra-review-v1.md',
    specialty: 'Infra',
    createdAt: '2026-04-05T10:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
  },
  {
    id: 'c6',
    userId: 'u1',
    name: 'Full-stack Developer',
    description:
      'Build a real-time chat application with WebSocket support and message persistence.',
    tag: 'Full-stack',
    challengeRepoUrl: 'https://github.com/prosigliere/challenge-fullstack',
    referenceRepoUrl: 'https://github.com/prosigliere/solution-fullstack',
    guidelineFilename: 'fullstack-review-v1.md',
    specialty: 'Full-stack',
    createdAt: '2026-04-06T10:00:00Z',
    updatedAt: '2026-04-06T10:00:00Z',
  },
];

// ─── Submissions ─────────────────────────────────────────────

const submissions: SubmissionDto[] = [
  // Challenge c1 — Frontend
  {
    id: 's-u1',
    challengeId: 'c1',
    userId: 'u1',
    candidateName: 'John Smith',
    submissionRepo: 'https://github.com/jsmith/prosigliere-frontend',
    status: 'pending',
    score: null,
    createdAt: '2026-04-14T09:00:00Z',
    updatedAt: '2026-04-14T09:00:00Z',
  },
  {
    id: 's-u2',
    challengeId: 'c1',
    userId: 'u1',
    candidateName: 'Emily Chen',
    submissionRepo: 'https://github.com/echen/prosigliere-frontend',
    status: 'pending',
    score: null,
    createdAt: '2026-04-14T10:00:00Z',
    updatedAt: '2026-04-14T10:00:00Z',
  },
  {
    id: 's-u3',
    challengeId: 'c1',
    userId: 'u1',
    candidateName: 'David Kim',
    submissionRepo: 'https://github.com/dkim/prosigliere-frontend',
    status: 'pending',
    score: null,
    createdAt: '2026-04-14T11:00:00Z',
    updatedAt: '2026-04-14T11:00:00Z',
  },
  // Challenge c2 — Backend
  {
    id: 's-u4',
    challengeId: 'c2',
    userId: 'u1',
    candidateName: 'Sofia Rossi',
    submissionRepo: 'https://github.com/srossi/prosigliere-backend',
    status: 'pending',
    score: null,
    createdAt: '2026-04-15T09:00:00Z',
    updatedAt: '2026-04-15T09:00:00Z',
  },
  {
    id: 's-u5',
    challengeId: 'c2',
    userId: 'u1',
    candidateName: 'James Wilson',
    submissionRepo: 'https://github.com/jwilson/prosigliere-backend',
    status: 'pending',
    score: null,
    createdAt: '2026-04-15T10:00:00Z',
    updatedAt: '2026-04-15T10:00:00Z',
  },
  // Challenge c3 — Data
  {
    id: 's-u6',
    challengeId: 'c3',
    userId: 'u1',
    candidateName: 'Aisha Patel',
    submissionRepo: 'https://github.com/apatel/prosigliere-data',
    status: 'pending',
    score: null,
    createdAt: '2026-04-16T09:00:00Z',
    updatedAt: '2026-04-16T09:00:00Z',
  },
  {
    id: 's-u7',
    challengeId: 'c3',
    userId: 'u1',
    candidateName: 'Marcus Brown',
    submissionRepo: 'https://github.com/mbrown/prosigliere-data',
    status: 'pending',
    score: null,
    createdAt: '2026-04-16T10:00:00Z',
    updatedAt: '2026-04-16T10:00:00Z',
  },
  // Challenge c4 — Mobile
  {
    id: 's-u8',
    challengeId: 'c4',
    userId: 'u1',
    candidateName: 'Lena Müller',
    submissionRepo: 'https://github.com/lmuller/prosigliere-mobile',
    status: 'pending',
    score: null,
    createdAt: '2026-04-17T09:00:00Z',
    updatedAt: '2026-04-17T09:00:00Z',
  },
  {
    id: 's-u9',
    challengeId: 'c4',
    userId: 'u1',
    candidateName: 'Carlos Garcia',
    submissionRepo: 'https://github.com/cgarcia/prosigliere-mobile',
    status: 'pending',
    score: null,
    createdAt: '2026-04-17T10:00:00Z',
    updatedAt: '2026-04-17T10:00:00Z',
  },
  // Challenge c5 — Infra
  {
    id: 's-u10',
    challengeId: 'c5',
    userId: 'u1',
    candidateName: 'Yuki Tanaka',
    submissionRepo: 'https://github.com/ytanaka/prosigliere-infra',
    status: 'pending',
    score: null,
    createdAt: '2026-04-18T09:00:00Z',
    updatedAt: '2026-04-18T09:00:00Z',
  },
  {
    id: 's-u11',
    challengeId: 'c5',
    userId: 'u1',
    candidateName: 'Olivia Martinez',
    submissionRepo: 'https://github.com/omartinez/prosigliere-infra',
    status: 'pending',
    score: null,
    createdAt: '2026-04-18T10:00:00Z',
    updatedAt: '2026-04-18T10:00:00Z',
  },
  // Challenge c6 — Full-stack
  {
    id: 's-u12',
    challengeId: 'c6',
    userId: 'u1',
    candidateName: 'Daniel Lee',
    submissionRepo: 'https://github.com/dlee/prosigliere-fullstack',
    status: 'pending',
    score: null,
    createdAt: '2026-04-19T09:00:00Z',
    updatedAt: '2026-04-19T09:00:00Z',
  },
  {
    id: 's-u13',
    challengeId: 'c6',
    userId: 'u1',
    candidateName: 'Anna Kowalski',
    submissionRepo: 'https://github.com/akowalski/prosigliere-fullstack',
    status: 'pending',
    score: null,
    createdAt: '2026-04-19T10:00:00Z',
    updatedAt: '2026-04-19T10:00:00Z',
  },
  {
    id: 's-u14',
    challengeId: 'c6',
    userId: 'u1',
    candidateName: 'Ryan O\'Brien',
    submissionRepo: 'https://github.com/robrien/prosigliere-fullstack',
    status: 'pending',
    score: null,
    createdAt: '2026-04-19T11:00:00Z',
    updatedAt: '2026-04-19T11:00:00Z',
  },
];

// ─── Evaluations ─────────────────────────────────────────────

const evaluations = new Map<string, EvaluationDto>([
  [
    's-u1',
    {
      id: 'e-u1',
      submissionId: 's-u1',
      status: 'completed',
      createdAt: '2026-04-14T09:05:00Z',
      completedAt: '2026-04-14T09:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u2',
    {
      id: 'e-u2',
      submissionId: 's-u2',
      status: 'running',
      createdAt: '2026-04-14T10:05:00Z',
      completedAt: null,
    },
  ],
  [
    's-u3',
    {
      id: 'e-u3',
      submissionId: 's-u3',
      status: 'completed',
      createdAt: '2026-04-14T11:05:00Z',
      completedAt: '2026-04-14T11:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u4',
    {
      id: 'e-u4',
      submissionId: 's-u4',
      status: 'completed',
      createdAt: '2026-04-15T09:05:00Z',
      completedAt: '2026-04-15T09:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u5',
    {
      id: 'e-u5',
      submissionId: 's-u5',
      status: 'completed',
      createdAt: '2026-04-15T10:05:00Z',
      completedAt: '2026-04-15T10:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u6',
    {
      id: 'e-u6',
      submissionId: 's-u6',
      status: 'completed',
      createdAt: '2026-04-16T09:05:00Z',
      completedAt: '2026-04-16T09:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u8',
    {
      id: 'e-u8',
      submissionId: 's-u8',
      status: 'running',
      createdAt: '2026-04-17T09:05:00Z',
      completedAt: null,
    },
  ],
  [
    's-u10',
    {
      id: 'e-u10',
      submissionId: 's-u10',
      status: 'completed',
      createdAt: '2026-04-18T09:05:00Z',
      completedAt: '2026-04-18T09:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
  [
    's-u12',
    {
      id: 'e-u12',
      submissionId: 's-u12',
      status: 'completed',
      createdAt: '2026-04-19T09:05:00Z',
      completedAt: '2026-04-19T09:08:00Z' as unknown as EvaluationDto['completedAt'],
    },
  ],
]);

// ─── Reports ─────────────────────────────────────────────────

const reports = new Map<string, ReportDto>([
  [
    's-u1',
    {
      id: 'r-u1',
      submissionId: 's-u1',
      score: 8.9,
      summary:
        'Strong React fundamentals with excellent TypeScript usage. Component architecture is clean and well-organized. Minor improvements possible in error handling patterns.',
      rubricScores: {
        codeQuality: 90,
        architecture: 88,
        testing: 85,
        readability: 92,
        problemSolving: 89,
      },
      followUpQuestions: [
        'How would you optimize the dashboard for large datasets?',
        'Describe your approach to state management in complex React apps.',
        'How do you handle error boundaries in production?',
      ],
      evaluatedAt: '2026-04-14T09:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u3',
    {
      id: 'r-u3',
      submissionId: 's-u3',
      score: 9.2,
      summary:
        'Exceptional code quality and architecture. Demonstrates deep understanding of React patterns and TypeScript best practices. Testing coverage is comprehensive.',
      rubricScores: {
        codeQuality: 95,
        architecture: 93,
        testing: 90,
        readability: 91,
        problemSolving: 92,
      },
      followUpQuestions: [
        'Walk me through your component composition strategy.',
        'How would you approach micro-frontend architecture?',
        'What trade-offs did you consider for the state management approach?',
      ],
      evaluatedAt: '2026-04-14T11:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u4',
    {
      id: 'r-u4',
      submissionId: 's-u4',
      score: 5.8,
      summary:
        'Basic implementation with several areas for improvement. API design follows REST conventions but lacks proper error handling. Testing is minimal.',
      rubricScores: {
        codeQuality: 55,
        architecture: 60,
        testing: 45,
        readability: 65,
        problemSolving: 58,
      },
      followUpQuestions: [
        'How would you improve the error handling in your API?',
        'What authentication strategy would you use in production?',
        'How would you handle rate limiting at scale?',
      ],
      evaluatedAt: '2026-04-15T09:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u5',
    {
      id: 'r-u5',
      submissionId: 's-u5',
      score: 7.5,
      summary:
        'Solid backend implementation with good separation of concerns. Authentication is well-implemented. Could benefit from more comprehensive test coverage.',
      rubricScores: {
        codeQuality: 78,
        architecture: 80,
        testing: 65,
        readability: 75,
        problemSolving: 72,
      },
      followUpQuestions: [
        'How would you scale this API to handle 10x traffic?',
        'Describe your database indexing strategy.',
        'How do you approach API versioning?',
      ],
      evaluatedAt: '2026-04-15T10:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u6',
    {
      id: 'r-u6',
      submissionId: 's-u6',
      score: 8.1,
      summary:
        'Well-designed ETL pipeline with good error recovery. Data validation is thorough. Performance optimization for large datasets is impressive.',
      rubricScores: {
        codeQuality: 82,
        architecture: 85,
        testing: 78,
        readability: 80,
        problemSolving: 83,
      },
      followUpQuestions: [
        'How would you handle schema evolution in the pipeline?',
        'Describe your approach to data quality monitoring.',
        'How would you make this pipeline real-time?',
      ],
      evaluatedAt: '2026-04-16T09:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u10',
    {
      id: 'r-u10',
      submissionId: 's-u10',
      score: 7.8,
      summary:
        'Good CI/CD pipeline setup with proper Docker practices. Kubernetes manifests are well-structured. Could improve on monitoring and observability aspects.',
      rubricScores: {
        codeQuality: 76,
        architecture: 82,
        testing: 72,
        readability: 80,
        problemSolving: 78,
      },
      followUpQuestions: [
        'How would you implement blue-green deployments?',
        'Describe your approach to secrets management in K8s.',
        'How do you handle rollback scenarios?',
      ],
      evaluatedAt: '2026-04-18T09:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
  [
    's-u12',
    {
      id: 'r-u12',
      submissionId: 's-u12',
      score: 8.5,
      summary:
        'Excellent full-stack implementation with real-time WebSocket support. Clean separation between frontend and backend. Good use of TypeScript throughout.',
      rubricScores: {
        codeQuality: 87,
        architecture: 88,
        testing: 80,
        readability: 85,
        problemSolving: 86,
      },
      followUpQuestions: [
        'How would you handle WebSocket reconnection strategies?',
        'Describe your approach to message ordering guarantees.',
        'How would you scale the real-time infrastructure?',
      ],
      evaluatedAt: '2026-04-19T09:08:00Z' as unknown as ReportDto['evaluatedAt'],
    },
  ],
]);

// ─── Interview Questions ─────────────────────────────────────

const interviewQuestions = new Map<string, InterviewQuestionDto[]>([
  [
    's-u1',
    [
      {
        id: 'iq-u1-1',
        submissionId: 's-u1',
        category: 'architecture',
        question:
          'How would you optimize the dashboard for large datasets?',
        context: 'Candidate used virtualization but could improve memoization.',
        createdAt: '2026-04-14T09:10:00Z',
      },
      {
        id: 'iq-u1-2',
        submissionId: 's-u1',
        category: 'code_quality',
        question:
          'Describe your approach to state management in complex React apps.',
        context: '',
        createdAt: '2026-04-14T09:10:01Z',
      },
      {
        id: 'iq-u1-3',
        submissionId: 's-u1',
        category: 'testing',
        question: 'How do you handle error boundaries in production?',
        context: '',
        createdAt: '2026-04-14T09:10:02Z',
      },
    ],
  ],
  [
    's-u3',
    [
      {
        id: 'iq-u3-1',
        submissionId: 's-u3',
        category: 'architecture',
        question: 'Walk me through your component composition strategy.',
        context: 'Excellent use of compound components pattern.',
        createdAt: '2026-04-14T11:10:00Z',
      },
      {
        id: 'iq-u3-2',
        submissionId: 's-u3',
        category: 'testing',
        question: 'How would you approach micro-frontend architecture?',
        context: '',
        createdAt: '2026-04-14T11:10:01Z',
      },
    ],
  ],
]);

// ─── Timer tracking for evaluation auto-transition ───────────

export const evaluationTimers = new Map<string, number>();

// ─── Database ────────────────────────────────────────────────

export const db: Database = {
  users,
  challenges,
  submissions,
  evaluations,
  reports,
  interviewQuestions,
};

// ─── Transform helpers ───────────────────────────────────────

export const withChallengeStats = (c: ChallengeDto): ChallengeDto => {
  return { ...c };
};

export const withSubmissionStatus = (s: SubmissionDto): SubmissionDto => {
  const evaluation = db.evaluations.get(s.id);
  if (!evaluation) {
    return { ...s, status: 'pending' as SubmissionDto['status'], score: null };
  }
  const report = db.reports.get(s.id);
  return {
    ...s,
    status: (evaluation.status === 'completed' ? 'completed' : evaluation.status === 'running' ? 'running' : evaluation.status === 'failed' ? 'failed' : 'pending') as SubmissionDto['status'],
    score: report?.score ?? null,
  };
};

// ─── Runtime helpers ─────────────────────────────────────────

let idCounter = 100;
export const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

export const generateReport = (submissionId: string): ReportDto => {
  const rubricScores = {
    codeQuality: Math.round(Math.random() * 40 + 60),
    architecture: Math.round(Math.random() * 40 + 60),
    testing: Math.round(Math.random() * 40 + 60),
    readability: Math.round(Math.random() * 40 + 60),
    problemSolving: Math.round(Math.random() * 40 + 60),
  };
  const avg =
    (rubricScores.codeQuality +
      rubricScores.architecture +
      rubricScores.testing +
      rubricScores.readability +
      rubricScores.problemSolving) /
    5;
  const score = Math.round((avg / 10) * 10) / 10;

  return {
    id: nextId('r'),
    submissionId,
    score,
    summary:
      'Auto-generated evaluation complete. The submission demonstrates competency across evaluated dimensions with room for targeted improvement.',
    rubricScores,
    followUpQuestions: [
      'Can you walk me through your design decisions?',
      'How would you improve this solution given more time?',
      'What trade-offs did you consider?',
    ],
    evaluatedAt: new Date().toISOString() as unknown as ReportDto['evaluatedAt'],
  };
};

export const resolveEvaluationStatus = (submissionId: string) => {
  const startTime = Date.now();
  evaluationTimers.set(submissionId, startTime);

  setTimeout(() => {
    const evaluation = db.evaluations.get(submissionId);
    if (evaluation && evaluation.status === 'running') {
      const completed: EvaluationDto = {
        ...evaluation,
        status: 'completed' as EvaluationDto['status'],
        completedAt: new Date().toISOString() as unknown as EvaluationDto['completedAt'],
      };
      db.evaluations.set(submissionId, completed);

      const report = generateReport(submissionId);
      db.reports.set(submissionId, report);

      evaluationTimers.delete(submissionId);
    }
  }, 3000);
};
