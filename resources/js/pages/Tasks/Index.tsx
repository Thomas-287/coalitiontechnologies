import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Task, Project, PageProps, BreadcrumbItem } from '@/types';
import { ReactSortable } from 'react-sortablejs';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {index, create, store, show, edit, update, destroy, reorder} from '@/routes/tasks';
 

interface Props extends PageProps {
    tasks: Task[];
    projects: Project[];
    selectedProjectId: string | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: index().url,
    },
];

export default function Index({ auth, tasks: initialTasks, projects, selectedProjectId }: Props) {
    const [tasks, setTasks] = useState(initialTasks);

    const handleReorder = (newTasks: Task[]) => {
        const reorderedTasks = newTasks.map((task, index) => ({
            id: task.id,
            priority: index + 1,
        }));

        axios.post(reorder().url, {
            tasks: reorderedTasks,
        }).then(() => {
            setTasks(newTasks.map((task, index) => ({
                ...task,
                priority: index + 1,
            })));
        }).catch((error) => {
            console.error('Error reordering tasks:', error);
        });
    };

    const handleDelete = (taskId: number) => {
        if (confirm('Are you sure you want to delete this task?')) {
            router.delete(destroy(taskId).url, {
                preserveScroll: true,
            });
        }
    };

    const handleProjectChange = (projectId: string) => {
        router.get(index({ project_id: projectId }).url, {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />

            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Manage and organize your tasks
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild variant="outline">
                            <Link href={ProjectRoutes.index().url}>
                                Manage Projects
                            </Link>
                        </Button>
                        <Button asChild>
                            <Link href={create().url}>
                                Create Task
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="bg-white rounded-lg border p-6">
                    <div className="grid gap-2">
                        <Label htmlFor="project_filter">
                            Filter by Project
                        </Label>
                        <select
                            id="project_filter"
                            value={selectedProjectId || ''}
                            onChange={(e) => handleProjectChange(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <option value="">All Projects</option>
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.project_name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="bg-white rounded-lg border">
                    {tasks.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p className="text-lg font-medium">No tasks found</p>
                            <p className="mt-1 text-sm">Create your first task to get started</p>
                        </div>
                    ) : (
                        <div className="p-6">
                            <p className="text-sm text-muted-foreground mb-4">
                                <strong>Tip:</strong> Drag and drop tasks to reorder them. Priority updates automatically.
                            </p>
                            <ReactSortable
                                list={tasks}
                                setList={setTasks}
                                onEnd={() => handleReorder(tasks)}
                                animation={150}
                                className="space-y-2"
                            >
                                {tasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className="flex items-center justify-between bg-gray-50 border rounded-lg p-4 cursor-move hover:bg-gray-100 transition"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className="text-muted-foreground font-mono text-sm font-medium">
                                                #{task.priority}
                                            </span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">
                                                    {task.name}
                                                </h3>
                                                {task.project && (
                                                    <span className="text-xs text-muted-foreground">
                                                        {task.project.project_name}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                            >
                                                <Link href={edit(task.id).url}>
                                                    Edit
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(task.id)}
                                                className="text-red-600 hover:text-red-800 hover:bg-red-50"
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </ReactSortable>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}