import type {
  ChallengeDto,
  ReportDto,
  RubricScoresDto,
  SubmissionDto,
  SubmissionStatus,
  UserDto,
} from '../../api/generated';

// ─── Types ───────────────────────────────────────────────────

export type Database = {
  users: UserDto[];
  challenges: ChallengeDto[];
  submissions: SubmissionDto[];
  reports: Map<string, ReportDto>;
};

// ─── Users ───────────────────────────────────────────────────

const users: UserDto[] = [
  {
    id: 'u1',
    email: 'admin@prosigliere.com',
    username: 'admin',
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
    codeRepository:
      'https://github.com/prosigliere/challenge-frontend-senior',
    referenceRepository:
      'https://github.com/prosigliere/solution-frontend-senior',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check component structure\n- Verify TypeScript usage',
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
    codeRepository: 'https://github.com/prosigliere/challenge-backend',
    referenceRepository: 'https://github.com/prosigliere/solution-backend',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check REST conventions\n- Verify error handling',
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
    codeRepository: 'https://github.com/prosigliere/challenge-data',
    referenceRepository: 'https://github.com/prosigliere/solution-data',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check pipeline design\n- Verify data validation',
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
    codeRepository: 'https://github.com/prosigliere/challenge-mobile',
    referenceRepository: 'https://github.com/prosigliere/solution-mobile',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check offline support\n- Verify cross-platform compatibility',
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
    codeRepository: 'https://github.com/prosigliere/challenge-infra',
    referenceRepository: 'https://github.com/prosigliere/solution-infra',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check Docker best practices\n- Verify K8s manifests',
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
    codeRepository: 'https://github.com/prosigliere/challenge-fullstack',
    referenceRepository: 'https://github.com/prosigliere/solution-fullstack',
    reviewGuidelineMd: '## Review Guidelines\n\n- Check WebSocket implementation\n- Verify message persistence',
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
    submissionRepo: 'https://github.com/jsmith/prosigliere-frontend',
    status: 'completed' as SubmissionStatus,
    score: 8.9,
    createdAt: '2026-04-14T09:00:00Z',
    updatedAt: '2026-04-14T09:08:00Z',
  },
  {
    id: 's-u2',
    challengeId: 'c1',
    userId: 'u1',
    submissionRepo: 'https://github.com/echen/prosigliere-frontend',
    status: 'evaluating' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-14T10:00:00Z',
    updatedAt: '2026-04-14T10:05:00Z',
  },
  {
    id: 's-u3',
    challengeId: 'c1',
    userId: 'u1',
    submissionRepo: 'https://github.com/dkim/prosigliere-frontend',
    status: 'completed' as SubmissionStatus,
    score: 9.2,
    createdAt: '2026-04-14T11:00:00Z',
    updatedAt: '2026-04-14T11:08:00Z',
  },
  // Challenge c2 — Backend
  {
    id: 's-u4',
    challengeId: 'c2',
    userId: 'u1',
    submissionRepo: 'https://github.com/srossi/prosigliere-backend',
    status: 'completed' as SubmissionStatus,
    score: 5.8,
    createdAt: '2026-04-15T09:00:00Z',
    updatedAt: '2026-04-15T09:08:00Z',
  },
  {
    id: 's-u5',
    challengeId: 'c2',
    userId: 'u1',
    submissionRepo: 'https://github.com/jwilson/prosigliere-backend',
    status: 'completed' as SubmissionStatus,
    score: 7.5,
    createdAt: '2026-04-15T10:00:00Z',
    updatedAt: '2026-04-15T10:08:00Z',
  },
  // Challenge c3 — Data
  {
    id: 's-u6',
    challengeId: 'c3',
    userId: 'u1',
    submissionRepo: 'https://github.com/apatel/prosigliere-data',
    status: 'completed' as SubmissionStatus,
    score: 8.1,
    createdAt: '2026-04-16T09:00:00Z',
    updatedAt: '2026-04-16T09:08:00Z',
  },
  {
    id: 's-u7',
    challengeId: 'c3',
    userId: 'u1',
    submissionRepo: 'https://github.com/mbrown/prosigliere-data',
    status: 'pending' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-16T10:00:00Z',
    updatedAt: '2026-04-16T10:00:00Z',
  },
  // Challenge c4 — Mobile
  {
    id: 's-u8',
    challengeId: 'c4',
    userId: 'u1',
    submissionRepo: 'https://github.com/lmuller/prosigliere-mobile',
    status: 'evaluating' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-17T09:00:00Z',
    updatedAt: '2026-04-17T09:05:00Z',
  },
  {
    id: 's-u9',
    challengeId: 'c4',
    userId: 'u1',
    submissionRepo: 'https://github.com/cgarcia/prosigliere-mobile',
    status: 'pending' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-17T10:00:00Z',
    updatedAt: '2026-04-17T10:00:00Z',
  },
  // Challenge c5 — Infra
  {
    id: 's-u10',
    challengeId: 'c5',
    userId: 'u1',
    submissionRepo: 'https://github.com/ytanaka/prosigliere-infra',
    status: 'completed' as SubmissionStatus,
    score: 7.8,
    createdAt: '2026-04-18T09:00:00Z',
    updatedAt: '2026-04-18T09:08:00Z',
  },
  {
    id: 's-u11',
    challengeId: 'c5',
    userId: 'u1',
    submissionRepo: 'https://github.com/omartinez/prosigliere-infra',
    status: 'pending' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-18T10:00:00Z',
    updatedAt: '2026-04-18T10:00:00Z',
  },
  // Challenge c6 — Full-stack
  {
    id: 's-u12',
    challengeId: 'c6',
    userId: 'u1',
    submissionRepo: 'https://github.com/dlee/prosigliere-fullstack',
    status: 'completed' as SubmissionStatus,
    score: 8.5,
    createdAt: '2026-04-19T09:00:00Z',
    updatedAt: '2026-04-19T09:08:00Z',
  },
  {
    id: 's-u13',
    challengeId: 'c6',
    userId: 'u1',
    submissionRepo: 'https://github.com/akowalski/prosigliere-fullstack',
    status: 'pending' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-19T10:00:00Z',
    updatedAt: '2026-04-19T10:00:00Z',
  },
  {
    id: 's-u14',
    challengeId: 'c6',
    userId: 'u1',
    submissionRepo: 'https://github.com/robrien/prosigliere-fullstack',
    status: 'pending' as SubmissionStatus,
    score: null,
    createdAt: '2026-04-19T11:00:00Z',
    updatedAt: '2026-04-19T11:00:00Z',
  },
];

// ─── Reports ─────────────────────────────────────────────────

const reports = new Map<string, ReportDto>([
  [
    's-u1',
    {
      id: 'r-u1',
      submissionId: 's-u1',
      summary:
        'Strong React fundamentals with excellent TypeScript usage. Component architecture is clean and well-organized. Minor improvements possible in error handling patterns.',
      rubricScore: {
        codeQuality: 9.0,
        correctness: 8.5,
        design: 8.8,
        testing: 8.5,
        documentation: 9.2,
      },
      followUpQuestions: [
        'How would you optimize the dashboard for large datasets?',
        'Describe your approach to state management in complex React apps.',
        'How do you handle error boundaries in production?',
      ],
    },
  ],
  [
    's-u3',
    {
      id: 'r-u3',
      submissionId: 's-u3',
      summary:
        'Exceptional code quality and architecture. Demonstrates deep understanding of React patterns and TypeScript best practices. Testing coverage is comprehensive.',
      rubricScore: {
        codeQuality: 9.5,
        correctness: 9.3,
        design: 9.3,
        testing: 9.0,
        documentation: 9.1,
      },
      followUpQuestions: [
        'Walk me through your component composition strategy.',
        'How would you approach micro-frontend architecture?',
        'What trade-offs did you consider for the state management approach?',
      ],
    },
  ],
  [
    's-u4',
    {
      id: 'r-u4',
      submissionId: 's-u4',
      summary:
        'Basic implementation with several areas for improvement. API design follows REST conventions but lacks proper error handling. Testing is minimal.',
      rubricScore: {
        codeQuality: 5.5,
        correctness: 6.0,
        design: 6.0,
        testing: 4.5,
        documentation: 6.5,
      },
      followUpQuestions: [
        'How would you improve the error handling in your API?',
        'What authentication strategy would you use in production?',
        'How would you handle rate limiting at scale?',
      ],
    },
  ],
  [
    's-u5',
    {
      id: 'r-u5',
      submissionId: 's-u5',
      summary:
        'Solid backend implementation with good separation of concerns. Authentication is well-implemented. Could benefit from more comprehensive test coverage.',
      rubricScore: {
        codeQuality: 7.8,
        correctness: 8.0,
        design: 8.0,
        testing: 6.5,
        documentation: 7.5,
      },
      followUpQuestions: [
        'How would you scale this API to handle 10x traffic?',
        'Describe your database indexing strategy.',
        'How do you approach API versioning?',
      ],
    },
  ],
  [
    's-u6',
    {
      id: 'r-u6',
      submissionId: 's-u6',
      summary:
        'Well-designed ETL pipeline with good error recovery. Data validation is thorough. Performance optimization for large datasets is impressive.',
      rubricScore: {
        codeQuality: 8.2,
        correctness: 8.5,
        design: 8.5,
        testing: 7.8,
        documentation: 8.0,
      },
      followUpQuestions: [
        'How would you handle schema evolution in the pipeline?',
        'Describe your approach to data quality monitoring.',
        'How would you make this pipeline real-time?',
      ],
    },
  ],
  [
    's-u10',
    {
      id: 'r-u10',
      submissionId: 's-u10',
      summary:
        'Good CI/CD pipeline setup with proper Docker practices. Kubernetes manifests are well-structured. Could improve on monitoring and observability aspects.',
      rubricScore: {
        codeQuality: 7.6,
        correctness: 8.2,
        design: 8.2,
        testing: 7.2,
        documentation: 8.0,
      },
      followUpQuestions: [
        'How would you implement blue-green deployments?',
        'Describe your approach to secrets management in K8s.',
        'How do you handle rollback scenarios?',
      ],
    },
  ],
  [
    's-u12',
    {
      id: 'r-u12',
      submissionId: 's-u12',
      summary:
        'Excellent full-stack implementation with real-time WebSocket support. Clean separation between frontend and backend. Good use of TypeScript throughout.',
      rubricScore: {
        codeQuality: 8.7,
        correctness: 8.8,
        design: 8.8,
        testing: 8.0,
        documentation: 8.5,
      },
      followUpQuestions: [
        'How would you handle WebSocket reconnection strategies?',
        'Describe your approach to message ordering guarantees.',
        'How would you scale the real-time infrastructure?',
      ],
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

// ─── Transform helpers ───────────────────────────────────────

export const withChallengeStats = (c: ChallengeDto): ChallengeDto => {
  return { ...c };
};

export const withSubmissionStatus = (s: SubmissionDto): SubmissionDto => {
  return { ...s };
};

// ─── Runtime helpers ─────────────────────────────────────────

let idCounter = 100;
export const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

export const generateReport = (submissionId: string): ReportDto => {
  const rubricScore: RubricScoresDto = {
    codeQuality: +(Math.random() * 4 + 6).toFixed(1),
    correctness: +(Math.random() * 4 + 6).toFixed(1),
    design: +(Math.random() * 4 + 6).toFixed(1),
    testing: +(Math.random() * 4 + 6).toFixed(1),
    documentation: +(Math.random() * 4 + 6).toFixed(1),
  };

  return {
    id: nextId('r'),
    submissionId,
    summary:
      'Auto-generated evaluation complete. The submission demonstrates competency across evaluated dimensions with room for targeted improvement.',
    rubricScore,
    followUpQuestions: [
      'Can you walk me through your design decisions?',
      'How would you improve this solution given more time?',
      'What trade-offs did you consider?',
    ],
  };
};

export const resolveSubmissionEvaluation = (submissionId: string) => {
  const submission = db.submissions.find((s) => s.id === submissionId);
  if (!submission) return;

  submission.status = 'evaluating' as SubmissionStatus;
  submission.updatedAt = new Date().toISOString();

  setTimeout(() => {
    const sub = db.submissions.find((s) => s.id === submissionId);
    if (sub && sub.status === ('evaluating' as SubmissionStatus)) {
      const report = generateReport(submissionId);
      db.reports.set(submissionId, report);

      const avg =
        (report.rubricScore.codeQuality +
          report.rubricScore.correctness +
          report.rubricScore.design +
          report.rubricScore.testing +
          report.rubricScore.documentation) /
        5;

      sub.status = 'completed' as SubmissionStatus;
      sub.score = +avg.toFixed(1);
      sub.updatedAt = new Date().toISOString();
    }
  }, 3000);
};
