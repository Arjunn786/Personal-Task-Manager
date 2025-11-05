import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/authSlice';
import { 
  addTask, 
  updateTask, 
  deleteTask, 
  toggleTaskComplete, 
  setFilter, 
  setTasks,
  Task 
} from '@/store/tasksSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import TaskCard from '@/components/TaskCard';
import TaskDialog from '@/components/TaskDialog';
import { Plus, LogOut, Filter } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { tasks, filter } = useAppSelector((state) => state.tasks);
  const { toast } = useToast();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        dispatch(setTasks(parsedTasks));
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
      }
    } else {
      // Load initial tasks from mock API
      fetchInitialTasks();
    }
  }, [dispatch]);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const fetchInitialTasks = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const todos = await response.json();
      
      const initialTasks: Task[] = todos.map((todo: any) => ({
        id: todo.id.toString(),
        title: todo.title,
        description: `Task from API - ${todo.title}`,
        priority: 'medium' as const,
        completed: todo.completed,
        createdAt: new Date().toISOString(),
      }));

      dispatch(setTasks(initialTasks));
      toast({
        title: "Tasks Loaded",
        description: "Initial tasks loaded from API",
      });
    } catch (error) {
      console.error('Error fetching initial tasks:', error);
      toast({
        title: "Error",
        description: "Failed to load initial tasks",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('tasks');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    dispatch(addTask(taskData));
    toast({
      title: "Task Added",
      description: "Your task has been added successfully",
    });
  };

  const handleUpdateTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      dispatch(updateTask({ id: editingTask.id, updates: taskData }));
      setEditingTask(null);
      toast({
        title: "Task Updated",
        description: "Your task has been updated successfully",
      });
    }
  };

  const handleCloseEdit = () => {
    setEditingTask(null);
  };

  const handleDeleteTask = (id: string) => {
    dispatch(deleteTask(id));
    toast({
      title: "Task Deleted",
      description: "Your task has been deleted successfully",
    });
  };

  const handleToggleComplete = (id: string) => {
    dispatch(toggleTaskComplete(id));
    const task = tasks.find(t => t.id === id);
    toast({
      title: task?.completed ? "Task Incomplete" : "Task Completed",
      description: task?.completed ? "Task marked as incomplete" : "Task marked as completed",
    });
  };

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'pending':
        return !task.completed;
      default:
        return true;
    }
  });

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
              <p className="text-sm text-gray-600">Welcome back, {user?.name}!</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{taskStats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{taskStats.completed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{taskStats.pending}</div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter:</span>
            <div className="flex gap-2">
              {(['all', 'completed', 'pending'] as const).map((filterOption) => (
                <Button
                  key={filterOption}
                  variant={filter === filterOption ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => dispatch(setFilter(filterOption))}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </Button>
              ))}
            </div>
          </div>
          
          <TaskDialog
            onSave={handleAddTask}
            trigger={
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Task
              </Button>
            }
          />
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <div className="text-gray-500">
                  {filter === 'all' ? 'No tasks yet. Create your first task!' :
                   filter === 'completed' ? 'No completed tasks yet.' :
                   'No pending tasks. Great job!'}
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>
      </div>

      {/* Edit Task Dialog */}
      {editingTask && (
        <TaskDialog
          key={editingTask.id}
          task={editingTask}
          onSave={handleUpdateTask}
          trigger={<></>}
        />
      )}
    </div>
  );
};

export default DashboardPage;