<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function index(Request $request): Response
    {
        $projectId = $request->query('project_id');

        $tasks = Task::with('project')
            ->when($projectId, fn($query) => $query->where('project_id', $projectId))
            ->orderBy('priority')
            ->get();

        $projects = Project::all();

        return Inertia::render('Tasks/Index', [
            'tasks' => $tasks,
            'projects' => $projects,
            'selectedProjectId' => $projectId,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Tasks/Create', [
            'projects' => Project::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'project_id' => 'nullable|exists:projects,id',
        ]);

        $maxPriority = Task::when($request->project_id, 
            fn($query) => $query->where('project_id', $request->project_id)
        )->max('priority') ?? 0;

        Task::create([
            'name' => $validated['name'],
            'project_id' => $validated['project_id'] ?? null,
            'priority' => $maxPriority + 1,
        ]);

        return redirect('/tasks' . ($request->project_id ? '?project_id=' . $request->project_id : ''));
    }

    public function edit(Task $task): Response
    {
        return Inertia::render('Tasks/Edit', [
            'task' => $task->load('project'),
            'projects' => Project::all(),
        ]);
    }

    public function update(Request $request, Task $task)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'project_id' => 'nullable|exists:projects,id',
        ]);

        $task->update($validated);

        return redirect('/tasks' . ($request->project_id ? '?project_id=' . $request->project_id : ''));
    }

    public function destroy(Task $task)
    {
        $projectId = $task->project_id;
        $task->delete();

        $this->reorderTasks($projectId);

        return redirect('/tasks' . ($projectId ? '?project_id=' . $projectId : ''));
    }

    public function reorder(Request $request)
    {
        $validated = $request->validate([
            'tasks' => 'required|array',
            'tasks.*.id' => 'required|exists:tasks,id',
            'tasks.*.priority' => 'required|integer',
        ]);

        foreach ($validated['tasks'] as $taskData) {
            Task::where('id', $taskData['id'])->update(['priority' => $taskData['priority']]);
        }

        return response()->json(['success' => true]);
    }

    private function reorderTasks($projectId = null)
    {
        $tasks = Task::when($projectId, 
            fn($query) => $query->where('project_id', $projectId)
        )->orderBy('priority')->get();

        foreach ($tasks as $index => $task) {
            $task->update(['priority' => $index + 1]);
        }
    }
}