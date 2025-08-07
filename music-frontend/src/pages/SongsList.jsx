import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
  Fab,
  Alert,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  PlayArrow,
  Search,
  FilterList,
} from '@mui/icons-material';
import { songsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const GENRES = [
  'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Country', 'Electronic',
  'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie',
  'Alternative', 'Metal', 'Punk', 'Other'
];

const SongsList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    genre: '',
    artist: '',
  });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, song: null });

  const fetchSongs = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value)
        ),
      };
      
      const response = await songsAPI.getAllSongs(params);
      setSongs(response.data.data.songs);
      setTotalPages(response.data.data.pagination.totalPages);
      setError('');
    } catch (err) {
      setError('Failed to fetch songs');
      console.error('Error fetching songs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, [page, filters]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setPage(1);
  };

  const handleSearch = (event) => {
    if (event.key === 'Enter') {
      handleFilterChange('search', event.target.value);
    }
  };

  const handleStreamSong = async (songId) => {
    try {
      await songsAPI.streamSong(songId);
      // Update stream count locally
      setSongs(prev => prev.map(song =>
        song._id === songId
          ? { ...song, streamCount: song.streamCount + 1 }
          : song
      ));
    } catch (err) {
      console.error('Error streaming song:', err);
    }
  };

  const handleDeleteSong = async () => {
    try {
      await songsAPI.deleteSong(deleteDialog.song._id);
      setSongs(prev => prev.filter(song => song._id !== deleteDialog.song._id));
      setDeleteDialog({ open: false, song: null });
      setError(''); // Clear any previous errors
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete song');
      console.error('Error deleting song:', err);
      setDeleteDialog({ open: false, song: null });
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const canEditSong = (song) => {
    return user && (user._id === song.addedBy._id || user.role === 'admin');
  };

  if (loading && songs.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Music Library
        </Typography>

        {/* Filters */}
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search songs, artists, albums..."
                variant="outlined"
                size="small"
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
                onKeyPress={handleSearch}
                onChange={(e) => {
                  if (!e.target.value) {
                    handleFilterChange('search', '');
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Genre</InputLabel>
                <Select
                  value={filters.genre}
                  label="Genre"
                  onChange={(e) => handleFilterChange('genre', e.target.value)}
                >
                  <MenuItem value="">All Genres</MenuItem>
                  {GENRES.map(genre => (
                    <MenuItem key={genre} value={genre}>{genre}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                placeholder="Filter by artist"
                variant="outlined"
                size="small"
                value={filters.artist}
                onChange={(e) => handleFilterChange('artist', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => setFilters({ search: '', genre: '', artist: '' })}
                startIcon={<FilterList />}
              >
                Clear
              </Button>
            </Grid>
          </Grid>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Songs Grid */}
        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : songs.length === 0 ? (
          <Box textAlign="center" py={8}>
            <Typography variant="h6" color="text.secondary">
              No songs found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {Object.values(filters).some(v => v) 
                ? 'Try adjusting your filters'
                : 'Be the first to add a song!'
              }
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {songs.map((song) => (
              <Grid item xs={12} sm={6} md={4} key={song._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h2" gutterBottom noWrap>
                      {song.title}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                      {song.artist}
                    </Typography>
                    {song.album && (
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Album: {song.album}
                      </Typography>
                    )}
                    <Box sx={{ mb: 1 }}>
                      <Chip
                        label={song.genre}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      {song.isExplicit && (
                        <Chip
                          label="Explicit"
                          size="small"
                          color="warning"
                          variant="outlined"
                          sx={{ ml: 1 }}
                        />
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Duration: {formatDuration(song.duration)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Streams: {song.streamCount || 0}
                    </Typography>
                    {song.rating && (
                      <Typography variant="body2" color="text.secondary">
                        Rating: {song.rating}/5 ⭐
                      </Typography>
                    )}
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                      Added by: {song.addedBy?.username}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      startIcon={<PlayArrow />}
                      onClick={() => handleStreamSong(song._id)}
                    >
                      Play
                    </Button>
                    {canEditSong(song) && (
                      <>
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/songs/edit/${song._id}`)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDeleteDialog({ open: true, song })}
                        >
                          <Delete />
                        </IconButton>
                      </>
                    )}
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, newPage) => setPage(newPage)}
              color="primary"
            />
          </Box>
        )}

        {/* Add Song FAB */}
        <Fab
          color="primary"
          aria-label="add song"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => navigate('/songs/new')}
        >
          <Add />
        </Fab>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialog.open}
          onClose={() => setDeleteDialog({ open: false, song: null })}
        >
          <DialogTitle>Delete Song</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to delete "{deleteDialog.song?.title}"?
              This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialog({ open: false, song: null })}>
              Cancel
            </Button>
            <Button onClick={handleDeleteSong} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default SongsList;
