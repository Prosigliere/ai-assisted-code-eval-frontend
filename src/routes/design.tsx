import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

import { StatusPill } from '@/components/ui/status-pill';
import { ScorePill } from '@/components/ui/score-pill';
import { ResourceChip } from '@/components/ui/resource-chip';
import { FileDrop } from '@/components/ui/file-drop';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { Icon } from '@/components/ui/icon';
import { Field } from '@/components/ui/field';
import { getAvatarColor, getInitials } from '@/lib/avatar';

export const Route = createFileRoute('/design')({
  component: DesignShowcase,
});

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-fg tracking-tight">{title}</h2>
      <Separator />
      {children}
    </section>
  );
}

function DesignShowcase() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="min-h-screen bg-bg p-page-x py-page-y">
      <div className="mx-auto max-w-4xl space-y-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-fg">
            Design System Showcase
          </h1>
          <p className="mt-2 text-md text-fg-muted">
            All UI primitives from{' '}
            <code className="text-xs bg-subtle-bg px-1 py-0.5 rounded">
              @/components/ui/*
            </code>
          </p>
        </div>

        {/* Buttons */}
        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="default">Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="review">Review</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="xs">
              XS Primary
            </Button>
            <Button variant="primary" size="sm">
              SM Primary
            </Button>
            <Button variant="primary" size="default">
              Default Primary
            </Button>
            <Button variant="primary" size="lg">
              LG Primary
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" disabled>
              Primary Disabled
            </Button>
            <Button variant="secondary" disabled>
              Secondary Disabled
            </Button>
            <Button variant="ghost" disabled>
              Ghost Disabled
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="ghost" size="icon">
              <Icon name="plus" />
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="search" />
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="filter" />
            </Button>
          </div>
        </Section>

        {/* Status Pills */}
        <Section title="Status Pills">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status="complete" />
            <StatusPill status="in-progress" />
            <StatusPill status="pending" />
            <StatusPill status="failed" />
          </div>
        </Section>

        {/* Score Pills */}
        <Section title="Score Pills">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-fg-muted w-20">Scale 10:</span>
              <ScorePill value={9.2} scale={10} />
              <ScorePill value={8.0} scale={10} />
              <ScorePill value={7.5} scale={10} />
              <ScorePill value={5.8} scale={10} />
              <ScorePill value={null} scale={10} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-fg-muted w-20">Scale 100:</span>
              <ScorePill value={92} scale={100} />
              <ScorePill value={80} scale={100} />
              <ScorePill value={65} scale={100} />
              <ScorePill value={40} scale={100} />
              <ScorePill value={null} scale={100} />
            </div>
          </div>
        </Section>

        {/* Badges */}
        <Section title="Badges (base)">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Section>

        {/* Resource Chips */}
        <Section title="Resource Chips">
          <div className="flex flex-wrap items-center gap-3">
            <ResourceChip
              icon="github"
              label="GitHub Repo"
              href="https://github.com"
            />
            <ResourceChip
              icon="monitor"
              label="Live Preview"
              href="https://example.com"
            />
            <ResourceChip
              icon="book"
              label="Documentation"
              href="https://docs.example.com"
            />
            <ResourceChip icon="file" label="Submission" href="#" />
            <ResourceChip icon="external" label="External Link" href="#" />
          </div>
        </Section>

        {/* File Drop */}
        <Section title="File Drop">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-fg-muted">Empty state</p>
              <FileDrop onFile={() => {}} />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-fg-muted">Has file</p>
              <FileDrop
                value={file ?? new File([''], 'submission.zip')}
                onFile={setFile}
              />
            </div>
          </div>
        </Section>

        {/* Mini Spinner */}
        <Section title="Mini Spinner">
          <div className="flex items-center gap-4">
            <MiniSpinner />
            <span className="text-sm text-fg-muted">Loading…</span>
          </div>
        </Section>

        {/* Field */}
        <Section title="Field">
          <div className="max-w-sm space-y-4">
            <Field label="Challenge Title" hint="A short, descriptive name">
              <Input placeholder="e.g. React Todo App" />
            </Field>
            <Field label="Description" error="This field is required">
              <Textarea placeholder="Describe the challenge…" />
            </Field>
          </div>
        </Section>

        {/* Card + Avatar */}
        <Section title="Card with Avatar">
          {(['Alice Johnson', 'Bob Smith', 'Carlos Diaz'] as const).map(
            (name) => {
              const color = getAvatarColor(name);
              return (
                <Card key={name} className="max-w-sm">
                  <CardHeader className="flex-row items-center gap-3">
                    <Avatar>
                      <AvatarFallback
                        style={{ background: color.bg, color: color.fg }}
                      >
                        {getInitials(name)}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-base">{name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-fg-muted">
                      Submitted 2 hours ago · React challenge
                    </p>
                  </CardContent>
                  <CardFooter className="gap-2">
                    <StatusPill status="complete" />
                    <ScorePill value={8} scale={10} />
                  </CardFooter>
                </Card>
              );
            },
          )}
        </Section>

        {/* Dialog */}
        <Section title="Dialog">
          <Dialog>
            <DialogTrigger render={<Button variant="primary" />}>
              <Icon name="plus" />
              Create Challenge
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Challenge</DialogTitle>
                <DialogDescription>
                  Fill in the details to create a new code challenge.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <Field label="Title">
                  <Input placeholder="Challenge name" />
                </Field>
                <Field label="Description">
                  <Textarea placeholder="Describe the challenge requirements…" />
                </Field>
              </DialogBody>
              <DialogFooter>
                <Button variant="secondary">Cancel</Button>
                <Button variant="primary">Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Section>

        {/* Alert Dialog */}
        <Section title="Alert Dialog">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              <Icon name="trash" />
              Remove Candidate
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove candidate?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently remove the candidate and all their
                  submissions. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Remove</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Section>

        {/* Sheet (Drawer) */}
        <Section title="Sheet (Review Drawer)">
          <Sheet>
            <SheetTrigger render={<Button variant="review" />}>
              <Icon name="eye" />
              Open Review
            </SheetTrigger>
            <SheetContent side="right" className="w-[420px]">
              <SheetHeader>
                <SheetTitle>Code Review</SheetTitle>
                <SheetDescription>Rubric evaluation scores</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-5">
                {[
                  { label: 'Code Quality', value: 85, tone: 'green' as const },
                  { label: 'Performance', value: 60, tone: 'amber' as const },
                  { label: 'Security', value: 30, tone: 'red' as const },
                ].map(({ label, value, tone }) => (
                  <div key={label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-fg">{label}</span>
                      <span className="text-fg-muted">{value}%</span>
                    </div>
                    <Progress value={value} tone={tone} />
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </Section>

        {/* Dropdown Menu */}
        <Section title="Dropdown Menu">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon" />}
            >
              <Icon name="dots" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Icon name="refresh" className="mr-2 size-4" /> Re-run
                evaluation
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon name="copy" className="mr-2 size-4" /> Copy link
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon name="download" className="mr-2 size-4" /> Download report
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Icon name="trash" className="mr-2 size-4" /> Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Section>

        {/* Table */}
        <Section title="Table">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Challenge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead className="w-[80px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                {
                  name: 'Alice Johnson',
                  challenge: 'React Todo App',
                  status: 'complete' as const,
                  score: 9,
                },
                {
                  name: 'Bob Smith',
                  challenge: 'API Gateway',
                  status: 'in-progress' as const,
                  score: 0,
                },
                {
                  name: 'Carlos Diaz',
                  challenge: 'Data Pipeline',
                  status: 'failed' as const,
                  score: 3,
                },
              ].map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{row.challenge}</TableCell>
                  <TableCell>
                    <StatusPill status={row.status} />
                  </TableCell>
                  <TableCell>
                    <ScorePill value={row.score} scale={10} />
                  </TableCell>
                  <TableCell>
                    <Button variant="review" size="sm">
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>

        {/* Skeleton */}
        <Section title="Skeleton">
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-20 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
          </div>
        </Section>

        {/* Tooltip */}
        <Section title="Tooltip">
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="https://github.com/very-long-org/very-long-repository-name"
                  className="inline-block max-w-[200px] truncate text-sm text-primary-600 underline"
                />
              }
            >
              https://github.com/very-long-org/very-long-repository-name
            </TooltipTrigger>
            <TooltipContent>
              https://github.com/very-long-org/very-long-repository-name
            </TooltipContent>
          </Tooltip>
        </Section>

        {/* Toasts */}
        <Section title="Toasts">
          <div className="flex flex-wrap gap-3">
            <Button
              variant="secondary"
              onClick={() => toast.success('Evaluation complete!')}
            >
              toast.success
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast.error('Evaluation failed')}
            >
              toast.error
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast.loading('Running evaluation…')}
            >
              toast.loading
            </Button>
          </div>
        </Section>

        {/* Progress bars */}
        <Section title="Progress (with tones)">
          <div className="max-w-sm space-y-4">
            <Progress value={90} tone="green" />
            <Progress value={55} tone="amber" />
            <Progress value={20} tone="red" />
            <Progress value={70} />
          </div>
        </Section>
      </div>
    </div>
  );
}
