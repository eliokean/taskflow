import { Component, inject, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { TaskService } from '../../services/task';

type TabType = 'all' | 'todo' | 'inprogress' | 'completed';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [NgClass],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class TasksComponent {
  taskService = inject(TaskService);

  activeTab = signal<TabType>('all');
  searchQuery = signal('');
  viewMode = signal<'list' | 'grid'>('list');

  filteredTasks = computed(() => {
    const tasks = this.taskService.tasks();
    const tab = this.activeTab();
    const query = this.searchQuery().toLowerCase();

    let filtered = tasks;

    if (tab === 'todo')        filtered = tasks.filter(t => !t.done && t.tag !== 'today');
    if (tab === 'inprogress')  filtered = tasks.filter(t => t.tag === 'today');
    if (tab === 'completed')   filtered = tasks.filter(t => t.done);

    if (query) {
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(query) ||
        t.project.toLowerCase().includes(query)
      );
    }

    return filtered;
  });

  todoCount      = computed(() => this.taskService.tasks().filter(t => !t.done && t.tag !== 'today').length);
  inProgressCount= computed(() => this.taskService.tasks().filter(t => t.tag === 'today').length);
  completedCount = computed(() => this.taskService.tasks().filter(t => t.done).length);

  setTab(tab: TabType) { this.activeTab.set(tab); }
  setView(mode: 'list' | 'grid') { this.viewMode.set(mode); }
  onSearch(e: Event) { this.searchQuery.set((e.target as HTMLInputElement).value); }
  toggle(id: number) { this.taskService.toggleTask(id); }

  getPriority(tag: string): string {
    if (tag === 'late') return 'High';
    if (tag === 'today') return 'Medium';
    return 'Low';
  }

  getStatusLabel(done: boolean, tag: string): string {
    if (done) return 'Completed';
    if (tag === 'today') return 'In Progress';
    return 'To Do';
  }
}