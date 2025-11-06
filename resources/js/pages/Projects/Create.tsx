import { useRef } from 'react';
import { Head, Link, Form } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { PageProps, BreadcrumbItem } from '@/types';
import InputError from '@/components/input-error';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as ProjectRoutes from '@/routes/projects';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Projects',
        href: ProjectRoutes.index().url,
    },
    {
        title: 'Create Project',
        href: ProjectRoutes.create().url,
    },
];

export default function Create({ auth }: PageProps) {
    const nameInput = useRef<HTMLInputElement>(null);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Project" />

            <div className="max-w-2xl space-y-6">
                <HeadingSmall
                    title="Create Project"
                    description="Add a new project category"
                />

                <div className="bg-white rounded-lg border p-6">
                    <Form
                        {...ProjectRoutes.store()}
                        options={{
                            preserveScroll: true,
                        }}
                        onError={(errors) => {
                            if (errors.project_name) {
                                nameInput.current?.focus();
                            }
                        }}
                        className="space-y-6"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="project_name">
                                        Project Name
                                    </Label>
                                    <Input
                                        id="project_name"
                                        ref={nameInput}
                                        name="project_name"
                                        type="text"
                                        className="mt-1 block w-full"
                                        placeholder="Enter project name"
                                        required
                                    />
                                    <InputError message={errors.project_name} />
                                </div>

                                <div className="flex items-center gap-4">
                                    <Button
                                        disabled={processing}
                                        data-test="create-project-button"
                                    >
                                        Create Project
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        type="button"
                                    >
                                        <Link href={ProjectRoutes.index().url}>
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