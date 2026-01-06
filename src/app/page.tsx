'use client';

import { useState, useEffect } from 'react';
import { Plus, Calendar, CheckCircle2, Clock, AlertCircle, Search, Sun, Moon, LayoutList, Kanban, Trash2, Edit3, TrendingUp, Target, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';

type Priority = 'low' | 'medium' | 'high' | 'urgent';
type Status = 'todo' | 'in_progress' | 'completed';
type Category = 'work' | 'personal' | 'health' | 'learning' | 'other';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  category: Category;
  dueDate?: string;
  scheduledTime?: string;
  createdAt: string;
}

const priorityColors: Record<string, string> = {
  low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  urgent: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const categoryLabels: Record<string, string> = {
  work: 'Trabajo',
  personal: 'Personal',
  health: 'Salud',
  learning: 'Aprendizaje',
  other: 'Otros',
};

const statusLabels: Record<string, string> = {
  todo: 'Por hacer',
  in_progress: 'En progreso',
  completed: 'Completado',
};

const HOURS = [
  '6:00', '7:00', '8:00', '9:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00', '22:00'
];

const TASKS_KEY = 'taskflow-tasks';
const SCHEDULE_KEY = 'taskflow-schedule';

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [schedule, setSchedule] = useState<Record<string, string>>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as Priority,
    category: 'other' as Category,
    dueDate: '',
    scheduledTime: '',
  });

  useEffect(() => {
    setMounted(true);
    loadData();
  }, []);

  const loadData = () => {
    try {
      const tasksStored = localStorage.getItem(TASKS_KEY);
      const scheduleStored = localStorage.getItem(SCHEDULE_KEY);
      
      if (tasksStored) {
        setTasks(JSON.parse(tasksStored));
      } else {
        const demoTasks: Task[] = [
          {
            id: '1',
            title: 'Reunión de equipo',
            description: 'Discutir prioridades del trimestre',
            priority: 'high',
            status: 'todo',
            category: 'work',
            scheduledTime: '9:00',
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            title: 'Ejercicio matutino',
            description: '30 minutos de cardio',
            priority: 'medium',
            status: 'todo',
            category: 'health',
            scheduledTime: '7:00',
            createdAt: new Date().toISOString(),
          },
        ];
        setTasks(demoTasks);
        saveTasks(demoTasks);
      }
      
      if (scheduleStored) {
        setSchedule(JSON.parse(scheduleStored));
      } else {
        const defaultSchedule: Record<string, string> = {
          '9:00': 'Iniciar trabajo',
          '12:00': 'Almuerzo',
          '18:00': 'Finalizar jornada',
        };
        setSchedule(defaultSchedule);
        saveSchedule(defaultSchedule);
      }
    } catch (error) {
      toast.error('Error al cargar datos');
    }
  };

  const saveTasks = (newTasks: Task[]) => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));
    setTasks(newTasks);
  };

  const saveSchedule = (newSchedule: Record<string, string>) => {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(newSchedule));
    setSchedule(newSchedule);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('El título es obligatorio');
      return;
    }

    if (editingTask) {
      const updatedTasks = tasks.map(task =>
        task.id === editingTask.id
          ? { ...task, ...formData }
          : task
      );
      saveTasks(updatedTasks);
      toast.success('Tarea actualizada');
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        ...formData,
        status: 'todo',
        createdAt: new Date().toISOString(),
      };
      saveTasks([...tasks, newTask]);
      toast.success('Tarea creada');
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      category: 'other',
      dueDate: '',
      scheduledTime: '',
    });
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate || '',
      scheduledTime: task.scheduledTime || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      const updatedTasks = tasks.filter(task => task.id !== id);
      saveTasks(updatedTasks);
      toast.success('Tarea eliminada');
    }
  };

  const handleToggleStatus = (id: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        const statusOrder: Status[] = ['todo', 'in_progress', 'completed'];
        const currentIndex = statusOrder.indexOf(task.status);
        const newStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
        return { ...task, status: newStatus };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  const getCompletionRate = () => {
    if (stats.total === 0) return 0;
    return Math.round((stats.completed / stats.total) * 100);
  };

  const getCategoryStats = () => {
    const categoryCount: Record<string, number> = {};
    tasks.forEach(task => {
      categoryCount[task.category] = (categoryCount[task.category] || 0) + 1;
    });
    return categoryCount;
  };

  const getPriorityStats = () => {
    const priorityCount: Record<string, number> = { low: 0, medium: 0, high: 0, urgent: 0 };
    tasks.forEach(task => {
      priorityCount[task.priority]++;
    });
    return priorityCount;
  };

  const getOverdueTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter(t => t.dueDate && t.dueDate < today && t.status !== 'completed').length;
  };

  const getScheduledTasksForHour = (hour: string) => {
    return tasks.filter(t => t.scheduledTime === hour);
  };

  const clearAllData = () => {
    if (confirm('¿Estás seguro de eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
      localStorage.removeItem(TASKS_KEY);
      localStorage.removeItem(SCHEDULE_KEY);
      setTasks([]);
      setSchedule({});
      toast.success('Todos los datos han sido eliminados');
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  TaskFlow Pro
                </h1>
                <p className="text-sm text-muted-foreground">Organiza tu día de manera eficiente</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Cambiar tema"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Por Hacer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.todo}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">En Progreso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.inProgress}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Completadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.completed}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="font-semibold">Progreso</span>
              </div>
              <Badge variant="outline" className="text-lg">
                {getCompletionRate()}%
              </Badge>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${getCompletionRate()}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="tasks" className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tasks" className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Tareas
            </TabsTrigger>
            <TabsTrigger value="schedule" className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              Horario
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Estadísticas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tasks">
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar tareas..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as Status | 'all')}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="todo">Por hacer</SelectItem>
                      <SelectItem value="in_progress">En progreso</SelectItem>
                      <SelectItem value="completed">Completadas</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterCategory} onValueChange={(value) => setFilterCategory(value as Category | 'all')}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      <SelectItem value="work">Trabajo</SelectItem>
                      <SelectItem value="personal">Personal</SelectItem>
                      <SelectItem value="health">Salud</SelectItem>
                      <SelectItem value="learning">Aprendizaje</SelectItem>
                      <SelectItem value="other">Otros</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2 border-l pl-4">
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('list')}
                    >
                      <LayoutList className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'kanban' ? 'default' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('kanban')}
                    >
                      <Kanban className="w-4 h-4" />
                    </Button>
                  </div>

                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 w-full md:w-auto" onClick={resetForm}>
                        <Plus className="w-4 h-4 mr-2" />
                        Nueva Tarea
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{editingTask ? 'Editar Tarea' : 'Nueva Tarea'}</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">Título *</label>
                            <Input
                              value={formData.title}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Escribe el título de la tarea"
                              autoFocus
                            />
                          </div>

                          <div>
                            <label className="text-sm font-medium mb-2 block">Descripción</label>
                            <Textarea
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Describe los detalles de la tarea"
                              rows={4}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium mb-2 block">Prioridad</label>
                              <Select
                                value={formData.priority}
                                onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="low">Baja</SelectItem>
                                  <SelectItem value="medium">Media</SelectItem>
                                  <SelectItem value="high">Alta</SelectItem>
                                  <SelectItem value="urgent">Urgente</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <label className="text-sm font-medium mb-2 block">Categoría</label>
                              <Select
                                value={formData.category}
                                onValueChange={(value) => setFormData({ ...formData, category: value as Category })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="work">Trabajo</SelectItem>
                                  <SelectItem value="personal">Personal</SelectItem>
                                  <SelectItem value="health">Salud</SelectItem>
                                  <SelectItem value="learning">Aprendizaje</SelectItem>
                                  <SelectItem value="other">Otros</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium mb-2 block">Fecha límite</label>
                              <Input
                                type="date"
                                value={formData.dueDate}
                                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                              />
                            </div>

                            <div>
                              <label className="text-sm font-medium mb-2 block">Hora programada</label>
                              <Select
                                value={formData.scheduledTime}
                                onValueChange={(value) => setFormData({ ...formData, scheduledTime: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Seleccionar hora" />
                                </SelectTrigger>
                                <SelectContent>
                                  {HOURS.map(hour => (
                                    <SelectItem key={hour} value={hour}>{hour}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        <DialogFooter className="mt-6">
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancelar
                          </Button>
                          <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                            {editingTask ? 'Actualizar' : 'Crear'}
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {getOverdueTasks() > 0 && (
              <Card className="mb-6 border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950 animate-pulse">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-red-900 dark:text-red-100">
                        {getOverdueTasks()} tarea{getOverdueTasks() > 1 ? 's' : ''} vencida{getOverdueTasks() > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {filteredTasks.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No hay tareas</h3>
                  <p className="text-muted-foreground mb-4">
                    {tasks.length === 0
                      ? 'Comienza creando tu primera tarea'
                      : 'No hay tareas que coincidan con los filtros'}
                  </p>
                  <Button onClick={() => setIsDialogOpen(true)} className="bg-gradient-to-r from-purple-600 to-pink-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Crear Tarea
                  </Button>
                </CardContent>
              </Card>
            ) : viewMode === 'list' ? (
              <div className="space-y-4">
                {filteredTasks.map((task) => (
                  <Card key={task.id} className={`hover:shadow-lg transition-all duration-200 ${task.status === 'completed' ? 'opacity-60' : ''}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={task.status === 'completed'}
                          onCheckedChange={() => handleToggleStatus(task.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h3 className={`font-semibold text-lg ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                              {task.title}
                            </h3>
                            <div className="flex items-center gap-2 shrink-0">
                              <Badge className={priorityColors[task.priority]}>
                                {task.priority === 'low' && 'Baja'}
                                {task.priority === 'medium' && 'Media'}
                                {task.priority === 'high' && 'Alta'}
                                {task.priority === 'urgent' && 'Urgente'}
                              </Badge>
                              <Badge variant="outline">
                                {statusLabels[task.status]}
                              </Badge>
                            </div>
                          </div>

                          {task.description && (
                            <p className={`text-sm text-muted-foreground mb-3 ${task.status === 'completed' ? 'line-through' : ''}`}>
                              {task.description}
                            </p>
                          )}

                          <div className="flex items-center gap-4 flex-wrap">
                            <Badge variant="secondary">{categoryLabels[task.category]}</Badge>

                            {task.scheduledTime && (
                              <Badge variant="outline" className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {task.scheduledTime}
                              </Badge>
                            )}

                            {task.dueDate && (
                              <div className={`flex items-center gap-1 text-sm ${
                                new Date(task.dueDate) < new Date() && task.status !== 'completed'
                                  ? 'text-red-600 dark:text-red-400 font-medium'
                                  : 'text-muted-foreground'
                              }`}>
                                <Calendar className="w-4 h-4" />
                                {new Date(task.dueDate).toLocaleDateString('es-ES', {
                                  weekday: 'short',
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(task)}>
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(task.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(['todo', 'in_progress', 'completed'] as Status[]).map((status) => (
                  <Card key={status} className="bg-muted/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center justify-between">
                        {statusLabels[status]}
                        <Badge variant="secondary">
                          {filteredTasks.filter(t => t.status === status).length}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[500px] pr-2">
                        <div className="space-y-3">
                          {filteredTasks
                            .filter(t => t.status === status)
                            .map((task) => (
                              <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleEdit(task)}>
                                <CardContent className="p-4">
                                  <h4 className={`font-medium mb-2 ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                                    {task.title}
                                  </h4>
                                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                    {task.description}
                                  </p>
                                  <div className="flex items-center justify-between">
                                    <Badge className={priorityColors[task.priority]}>
                                      {task.priority === 'low' && 'Baja'}
                                      {task.priority === 'medium' && 'Media'}
                                      {task.priority === 'high' && 'Alta'}
                                      {task.priority === 'urgent' && 'Urgente'}
                                    </Badge>
                                    {task.scheduledTime && (
                                      <Badge variant="outline" className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {task.scheduledTime}
                                      </Badge>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          {filteredTasks.filter(t => t.status === status).length === 0 && (
                            <div className="text-center py-8 text-muted-foreground text-sm">
                              No hay tareas
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {tasks.length > 0 && (
              <div className="mt-8 text-center">
                <Button
                  variant="outline"
                  onClick={clearAllData}
                  className="text-red-600 hover:text-red-700 hover:border-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar todos los datos
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Horario Diario
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-4">
                    {HOURS.map((hour) => {
                      const scheduledTasks = getScheduledTasksForHour(hour);
                      const scheduleNote = schedule[hour];
                      return (
                        <Card key={hour} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex gap-4">
                              <div className="flex-shrink-0 w-20">
                                <Badge className="w-full justify-center bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                  {hour}
                                </Badge>
                              </div>
                              <div className="flex-1 min-w-0">
                                {scheduleNote && (
                                  <p className="text-sm font-medium text-muted-foreground mb-2">
                                    {scheduleNote}
                                  </p>
                                )}
                                {scheduledTasks.length > 0 ? (
                                  <div className="space-y-2">
                                    {scheduledTasks.map((task) => (
                                      <Card key={task.id} className={`p-3 ${task.status === 'completed' ? 'opacity-60' : ''}`}>
                                        <div className="flex items-start gap-2">
                                          <Checkbox
                                            checked={task.status === 'completed'}
                                            onCheckedChange={() => handleToggleStatus(task.id)}
                                            className="mt-1"
                                          />
                                          <div className="flex-1 min-w-0">
                                            <h4 className={`font-medium ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                                              {task.title}
                                            </h4>
                                            <Badge className={`mt-1 ${priorityColors[task.priority]}`}>
                                              {task.priority === 'low' && 'Baja'}
                                              {task.priority === 'medium' && 'Media'}
                                              {task.priority === 'high' && 'Alta'}
                                              {task.priority === 'urgent' && 'Urgente'}
                                            </Badge>
                                          </div>
                                        </div>
                                      </Card>
                                    ))}
                                  </div>
                                ) : (
                                  <div className="h-16 flex items-center justify-center border-2 border-dashed rounded-lg border-muted">
                                    <p className="text-sm text-muted-foreground">
                                      Sin tareas programadas
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Por Categoría
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(getCategoryStats()).map(([category, count]) => (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{categoryLabels[category] || category}</span>
                          <span className="font-medium">{count} tarea{count !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full"
                            style={{ width: `${(count / stats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Por Prioridad
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(getPriorityStats()).map(([priority, count]) => (
                      <div key={priority} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">
                            {priority === 'low' && 'Baja'}
                            {priority === 'medium' && 'Media'}
                            {priority === 'high' && 'Alta'}
                            {priority === 'urgent' && 'Urgente'}
                          </span>
                          <span className="font-medium">{count} tarea{count !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className={`h-full rounded-full ${
                              priority === 'urgent' ? 'bg-red-500' :
                              priority === 'high' ? 'bg-orange-500' :
                              priority === 'medium' ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${(count / stats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2025 TaskFlow Pro. Todos los datos se almacenan localmente en tu navegador.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Funcionando con localStorage
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
