import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Project, PageProps, BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import * as ProjectRoutes from '@/routes/projects';
import * as TaskRoutes from '@/routes/tasks';

interface Props extends PageProps {
    projects: Project[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Projects',
        href: ProjectRoutes.index().url,
    },
];

export default function Index({ auth, projects }: Props) {
    const handleDelete = (projectId: number) => {
        if (confirm('Are you sure? This will delete all tasks in this project.')) {
            router.delete(ProjectRoutes.destroy(projectId).url, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Projects" />

            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Manage your project categories
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild variant="outline">
                            <Link href={TaskRoutes.index().url}>
                                Back to Tasks
                            </Link>
                        </Button>
                        <Button asChild>
                            <Link href={ProjectRoutes.create().url}>
                                Create Project
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="bg-white rounded-lg border overflow-hidden">
                    {projects.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p className="text-lg font-medium">No projects found</p>
                            <p className="mt-1 text-sm">Create your first project to get started</p>
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Tasks
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {projects.map((project) => (
                                    <tr key={project.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {project.project_name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {project.tasks_count} task{project.tasks_count !== 1 ? 's' : ''}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    asChild
                                                    variant="ghost"
                                                    size="sm"
                                                >
                                                    <Link href={TaskRoutes.index({ project_id: project.id }).url}>
                                                        View Tasks
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    variant="ghost"
                                                    size="sm"
                                                >
                                                    <Link href={ProjectRoutes.edit(project.id).url}>
                                                        Edit
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(project.id)}
                                                    className="text-red-600 hover:text-red-800 hover:bg-red-50"
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}