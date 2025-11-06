import { useRef } from 'react';
import { Head, Link, Form } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Project, PageProps, BreadcrumbItem } from '@/types';
import InputError from '@/components/input-error';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as TaskRoutes from '@/routes/tasks';

interface Props extends PageProps {
    projects: Project[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: TaskRoutes.index().url,
    },
    {
        title: 'Create Task',
        href: TaskRoutes.create().url,
    },
];

export default function Create({ auth, projects }: Props) {
    const nameInput = useRef<HTMLInputElement>(null);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Task" />

            <div className="max-w-2xl space-y-6">
                <HeadingSmall
                    title="Create Task"
                    description="Add a new task to your list"
                />

                <div className="bg-white rounded-lg border p-6">
                    <Form
                        {...TaskRoutes.store()}
                        options={{
                            preserveScroll: true,
                        }}
                        onError={(errors) => {
                            if (errors.name) {
                                nameInput.current?.focus();
                            }
                        }}
                        className="space-y-6"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">
                                        Task Name
                                    </Label>
                                    <Input
                                        id="name"
                                        ref={nameInput}
                                        name="name"
                                        type="text"
                                        className="mt-1 block w-full"
                                        placeholder="Enter task name"
                                        required
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="project_id">
                                        Project (Optional)
                                    </Label>
                                    <select
                                        id="project_id"
                                        name="project_id"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <option value="">No Project</option>
                                        {projects.map((project) => (
                                            <option key={project.id} value={project.id}>
                                                {project.project_name}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.project_id} />
                                </div>

                                <div className="flex items-center gap-4">
                                    <Button
                                        disabled={processing}
                                        data-test="create-task-button"
                                    >
                                        Create Task
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        type="button"
                                    >
                                        <Link href={TaskRoutes.index().url}>
                                            Cancel
                                        </Link>
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
}