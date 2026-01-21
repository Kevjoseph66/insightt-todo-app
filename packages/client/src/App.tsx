import { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Paper,
  Box,
  Chip,
  CircularProgress,
  Alert,
  Snackbar,
  Card,
  CardContent,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  Logout as LogoutIcon,
  Login as LoginIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Archive as ArchiveIcon,
  MoreVert as MoreVertIcon,
} from "@mui/icons-material";
import type { Task, TaskStatusType } from "@app/shared/src/task";
import { useTasks } from "./hooks/useTask";
import api from "./api/axios";

// Colors for each status
const STATUS_COLORS = {
  PENDING: 'default',
  IN_PROGRESS: 'info',
  DONE: 'success',
  ARCHIVED: 'default',
} as const;

function App() {
  const { user, loginWithRedirect, logout, isAuthenticated, isLoading: authLoading, getAccessTokenSilently } = useAuth0();
  const { tasks, createTask, deleteTask, markTaskAsDone, updateTask, isLoading } = useTasks();
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Sync user with backend when authenticated
  useEffect(() => {
    const syncUser = async () => {
      if (isAuthenticated && user) {
        try {
          const token = await getAccessTokenSilently();
          await api.post('/auth/sync', {
            email: user.email,
            name: user.name
          }, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
        } catch (error) {
          console.error("Error syncing user:", error);
        }
      }
    };

    syncUser();
  }, [isAuthenticated, user, getAccessTokenSilently]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      await createTask({ title: newTaskTitle, status: "PENDING" });
      setNewTaskTitle("");
      setSuccessMsg("Task created successfully!");
    } catch {
      setErrorMsg("Error creating task");
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, task: Task) => {
    setAnchorEl(event.currentTarget);
    setSelectedTask(task);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedTask(null);
  };

  const handleStatusChange = async (newStatus: TaskStatusType) => {
    if (!selectedTask) return;

    try {
      if (newStatus === 'DONE') {
        await markTaskAsDone(selectedTask._id!);
      } else {
        await updateTask({
          id: selectedTask._id!,
          data: { status: newStatus }
        });
      }
      setSuccessMsg(`Status updated to ${newStatus}`);
      handleMenuClose();
    } catch (_error) {
      setErrorMsg("Error updating status. Check valid transitions.");
      handleMenuClose();
    }
  };

  const handleDelete = async (taskId: string) => {
    try {
      await deleteTask(taskId);
      setSuccessMsg("Task deleted successfully");
    } catch {
      setErrorMsg("Error deleting task");
    }
  };

  // Get available actions based on current status
  const getAvailableActions = (status: TaskStatusType) => {
    const actions = {
      PENDING: [
        { label: 'Start Task', status: 'IN_PROGRESS' as TaskStatusType, icon: <PlayIcon fontSize="small" /> },
        { label: 'Mark as Done', status: 'DONE' as TaskStatusType, icon: <CheckCircleIcon fontSize="small" /> },
      ],
      IN_PROGRESS: [
        { label: 'Move to Pending', status: 'PENDING' as TaskStatusType, icon: <PauseIcon fontSize="small" /> },
        { label: 'Mark as Done', status: 'DONE' as TaskStatusType, icon: <CheckCircleIcon fontSize="small" /> },
      ],
      DONE: [
        { label: 'Archive', status: 'ARCHIVED' as TaskStatusType, icon: <ArchiveIcon fontSize="small" /> },
      ],
      ARCHIVED: [],
    };
    return actions[status] || [];
  };

  if (authLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="#f5f5f5"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#f5f5f5'
    }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            📋 Insightt To-Do App
          </Typography>
          {isAuthenticated ? (
            <Box display="flex" alignItems="center" gap={2}>
              <Chip
                label={user?.email || user?.name}
                variant="outlined"
                sx={{ color: 'white', borderColor: 'white' }}
              />
              <Button
                color="inherit"
                onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                startIcon={<LogoutIcon />}
                variant="outlined"
                sx={{ borderColor: 'white' }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Button
              color="inherit"
              onClick={() => loginWithRedirect()}
              startIcon={<LoginIcon />}
              variant="outlined"
              sx={{ borderColor: 'white' }}
            >
              Login with Auth0
            </Button>
          )}
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container
        maxWidth="xl"
        sx={{
          flex: 1,
          py: 4,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {!isAuthenticated ? (
          <Card sx={{ mt: 8 }}>
            <CardContent sx={{ textAlign: 'center', py: 6 }}>
              <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
                Welcome! 👋
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
                Sign in with Auth0 to manage your tasks securely.
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => loginWithRedirect()}
                startIcon={<LoginIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem'
                }}
              >
                Sign In
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Dashboard Header */}
            <Paper elevation={2} sx={{ p: 3, mb: 3, bgcolor: 'white' }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                📊 Task Dashboard
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                User: <strong>{user?.email}</strong>
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip
                  label={`Total: ${tasks.length}`}
                  color="primary"
                  variant="filled"
                />
                <Chip
                  label={`⏳ Pending: ${tasks.filter(t => t.status === 'PENDING').length}`}
                  color="default"
                  variant="outlined"
                />
                <Chip
                  label={`▶️ In Progress: ${tasks.filter(t => t.status === 'IN_PROGRESS').length}`}
                  color="info"
                />
                <Chip
                  label={`✅ Done: ${tasks.filter(t => t.status === 'DONE').length}`}
                  color="success"
                />
                <Chip
                  label={`📦 Archived: ${tasks.filter(t => t.status === 'ARCHIVED').length}`}
                  color="default"
                  variant="filled"
                  sx={{ opacity: 0.7 }}
                />
              </Box>
            </Paper>

            {/* New Task Input */}
            <Paper
              component="form"
              onSubmit={handleCreate}
              elevation={2}
              sx={{ p: 3, mb: 3, display: 'flex', gap: 2, bgcolor: 'white' }}
            >
              <TextField
                fullWidth
                variant="outlined"
                label="New Task"
                placeholder="What do you need to do today?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                disabled={isLoading}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={!newTaskTitle.trim() || isLoading}
                startIcon={<AddIcon />}
                sx={{ minWidth: '140px' }}
              >
                Add Task
              </Button>
            </Paper>

            {/* Task List */}
            {isLoading && tasks.length === 0 ? (
              <Box display="flex" justifyContent="center" py={5}>
                <CircularProgress />
              </Box>
            ) : (
              <Paper elevation={2} sx={{ bgcolor: 'white' }}>
                <List>
                  {tasks.length === 0 ? (
                    <ListItem>
                      <ListItemText
                        primary="No tasks yet"
                        secondary="Create your first task above!"
                        sx={{ textAlign: 'center', py: 4 }}
                      />
                    </ListItem>
                  ) : (
                    tasks.map((task) => (
                      <ListItem
                        key={task._id}
                        divider
                        sx={{
                          '&:hover': { bgcolor: '#f5f5f5' },
                          transition: 'background-color 0.2s',
                          opacity: task.status === 'ARCHIVED' ? 0.6 : 1
                        }}
                      >
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Typography
                                variant="body1"
                                sx={{
                                  textDecoration: task.status === 'DONE' || task.status === 'ARCHIVED' ? 'line-through' : 'none',
                                  color: task.status === 'DONE' || task.status === 'ARCHIVED' ? 'text.secondary' : 'text.primary',
                                  fontWeight: task.status === 'IN_PROGRESS' ? 600 : task.status === 'DONE' ? 'normal' : 500
                                }}
                              >
                                {task.title}
                              </Typography>
                            </Box>
                          }
                          secondary={
                            <Box sx={{ mt: 1 }}>
                              <Chip
                                label={task.status.replace('_', ' ')}
                                size="small"
                                color={STATUS_COLORS[task.status as TaskStatusType]}
                                sx={{ fontSize: '0.75rem' }}
                              />
                            </Box>
                          }
                        />

                        <ListItemSecondaryAction>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            {task.status !== 'ARCHIVED' && (
                              <IconButton
                                onClick={(e) => handleMenuOpen(e, task)}
                                size="small"
                                disabled={getAvailableActions(task.status as TaskStatusType).length === 0}
                              >
                                <MoreVertIcon />
                              </IconButton>
                            )}
                            <IconButton
                              edge="end"
                              aria-label="delete"
                              onClick={() => handleDelete(task._id!)}
                              color="error"
                              size="small"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))
                  )}
                </List>
              </Paper>
            )}
          </>
        )}
      </Container>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        {selectedTask && getAvailableActions(selectedTask.status as TaskStatusType).map((action) => (
          <MenuItem
            key={action.status}
            onClick={() => handleStatusChange(action.status)}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {action.icon}
              <Typography>{action.label}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>

      {/* Snackbars for messages */}
      <Snackbar
        open={!!errorMsg}
        autoHideDuration={6000}
        onClose={() => setErrorMsg(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setErrorMsg(null)} variant="filled">
          {errorMsg}
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!successMsg}
        autoHideDuration={3000}
        onClose={() => setSuccessMsg(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSuccessMsg(null)} variant="filled">
          {successMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
