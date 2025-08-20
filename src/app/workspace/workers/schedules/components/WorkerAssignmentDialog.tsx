import { useState, useCallback, useMemo, useRef } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Tab } from '@headlessui/react';
import { useVirtualizer } from '@tanstack/react-virtual';
import debounce from 'lodash.debounce';
import { Search, X, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useWorkerStore } from '@/hooks/stores/useWorkerStore';
import { Worker } from '@/types/business/worker';

interface WorkerAssignmentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (selectedWorkers: string[]) => void;
  maxWorkers: number;
  currentlyAssigned: string[];
  shiftTime?: string;
}

const departments = ['Operations', 'Maintenance', 'Security', 'Administration'];
const roles = ['Operator', 'Supervisor', 'Technician', 'Manager'];

export function WorkerAssignmentDialog({
  isOpen,
  onClose,
  onSave,
  maxWorkers,
  currentlyAssigned,
  shiftTime,
}: WorkerAssignmentDialogProps) {
  const {
    workers,
  } = useWorkerStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWorkers, setSelectedWorkers] = useState<string[]>(currentlyAssigned);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [_selectedQualification, _setSelectedQualification] = useState<string>("");
  const virtualizerRef = useRef<ReturnType<typeof useVirtualizer<HTMLDivElement, Element>> | null>(null);

  const debouncedSearch = useMemo(
    () => debounce((query: string) => setSearchQuery(query), 300),
    []
  );

  const filteredWorkers = useMemo(() => {
    // Add fallback value to prevent undefined error
    const safeWorkers = workers || [];
    return safeWorkers.filter((worker: Worker) => {
      const matchesSearch = worker.fullName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDepartment = selectedDepartment === 'all' || worker.workerType === selectedDepartment;
      const matchesRole = selectedRole === 'all' || worker.workerType === selectedRole;
      
      return matchesSearch && matchesDepartment && matchesRole;
    });
  }, [workers, searchQuery, selectedDepartment, selectedRole]);

  const availableWorkers = useMemo(() => {
    return filteredWorkers.filter((_worker: Worker) => {
      // For now, assume all workers are available
      // TODO: Implement proper availability checking
      return true;
    });
  }, [filteredWorkers]);

  const parentRef = useCallback((node: HTMLDivElement | null) => {
    if (node !== null && virtualizerRef.current) {
      virtualizerRef.current.measure();
    }
  }, []);

  const virtualizer = useVirtualizer<HTMLDivElement, Element>({
    count: availableWorkers.length,
    getScrollElement: () => document.getElementById('worker-list') as HTMLDivElement | null,
    estimateSize: () => 48,
    overscan: 5,
  });

  virtualizerRef.current = virtualizer;

  const handleWorkerSelect = (workerId: string) => {
    setSelectedWorkers((prev) => {
      if (prev.includes(workerId)) {
        return prev.filter((id) => id !== workerId);
      }
      if (prev.length < maxWorkers) {
        return [...prev, workerId];
      }
      return prev;
    });
  };

  const handleSave = () => {
    onSave(selectedWorkers);
    onClose();
  };

  const _handleScroll = useCallback(() => {
    if (virtualizer) {
      virtualizer.scrollToIndex(0);
    }
  }, [virtualizer]);

  return (
    <Transition appear show={isOpen} as="div">
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as="div"
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as="div"
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Dialog.Title className="text-lg font-medium">
                    Assign Workers to Shift
                  </Dialog.Title>
                  <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  {/* Search and Filters */}
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search workers..."
                        className="pl-9"
                        onChange={(e) => debouncedSearch(e.target.value)}
                      />
                    </div>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={selectedRole} onValueChange={setSelectedRole}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        {roles.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Tabs */}
                  <Tab.Group>
                    <Tab.List className="flex space-x-1 rounded-xl bg-muted p-1">
                      <Tab
                        className={({ selected }) =>
                          `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                            selected
                              ? 'bg-white text-primary shadow'
                              : 'text-muted-foreground hover:text-foreground'
                          }`
                        }
                      >
                        Available Workers ({availableWorkers.length})
                      </Tab>
                      <Tab
                        className={({ selected }) =>
                          `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                            selected
                              ? 'bg-white text-primary shadow'
                              : 'text-muted-foreground hover:text-foreground'
                          }`
                        }
                      >
                        Selected Workers ({selectedWorkers.length}/{maxWorkers})
                      </Tab>
                    </Tab.List>
                    <Tab.Panels className="mt-2">
                      <Tab.Panel>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Available for {shiftTime}</span>
                            <span>{selectedWorkers.length}/{maxWorkers} selected</span>
                          </div>
                          <div
                            id="worker-list"
                            ref={parentRef}
                            className="h-64 overflow-auto rounded-md border"
                          >
                            <div
                              style={{
                                height: `${virtualizer.getTotalSize()}px`,
                                width: '100%',
                                position: 'relative',
                              }}
                            >
                              {virtualizer.getVirtualItems().map((virtualRow) => {
                                const worker = availableWorkers[virtualRow.index];
                                const isSelected = selectedWorkers.includes(worker.id);
                                // TODO: Implement conflict detection
                        const conflicts: Array<{ type: string; message: string }> = [];

                                return (
                                  <div
                                    key={worker.id}
                                    data-index={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                    className={`absolute top-0 left-0 w-full ${
                                      isSelected ? 'bg-primary/10' : 'hover:bg-muted/50'
                                    }`}
                                    style={{
                                      transform: `translateY(${virtualRow.start}px)`,
                                    }}
                                  >
                                    <div className="flex items-center space-x-3 p-3">
                                      <Checkbox
                                        checked={isSelected}
                                        onCheckedChange={() => handleWorkerSelect(worker.id)}
                                        disabled={!isSelected && selectedWorkers.length >= maxWorkers}
                                      />
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center space-x-2">
                                          <span className="font-medium truncate">
                                            {worker.fullName}
                                          </span>
                                          {conflicts.length > 0 && (
                                            <Badge variant="destructive" className="text-xs">
                                              Conflict
                                            </Badge>
                                          )}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                          {worker.workerType} • {worker.location}
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Badge variant="outline" className="text-xs">
                                          {worker.shift}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </Tab.Panel>
                      <Tab.Panel>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Selected Workers</span>
                            <span>{selectedWorkers.length}/{maxWorkers}</span>
                          </div>
                          <div className="space-y-2">
                            {selectedWorkers.length === 0 ? (
                              <div className="text-center py-8 text-muted-foreground">
                                No workers selected
                              </div>
                            ) : (
                              selectedWorkers.map((workerId) => {
                                const worker = workers.find((w: Worker) => w.id === workerId);
                                if (!worker) return null;

                                return (
                                  <div
                                    key={worker.id}
                                    className="flex items-center justify-between p-3 rounded-md border"
                                  >
                                    <div className="flex items-center space-x-3">
                                      <UserPlus className="h-4 w-4 text-primary" />
                                      <div>
                                        <div className="font-medium">{worker.fullName}</div>
                                        <div className="text-sm text-muted-foreground">
                                          {worker.workerType} • {worker.location}
                                        </div>
                                      </div>
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleWorkerSelect(worker.id)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      </Tab.Panel>
                    </Tab.Panels>
                  </Tab.Group>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      {selectedWorkers.length} of {maxWorkers} workers selected
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" onClick={onClose}>
                        Cancel
                      </Button>
                      <Button onClick={handleSave} disabled={selectedWorkers.length === 0}>
                        Assign Workers
                      </Button>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
} 