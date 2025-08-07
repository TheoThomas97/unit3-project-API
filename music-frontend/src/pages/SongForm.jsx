import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Chip,
  Grid,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { songsAPI } from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

const GENRES = [
  'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Country', 'Electronic',
  'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie',
  'Alternative', 'Metal', 'Punk', 'Other'
];

const schema = yup.object({
  title: yup
    .string()
    .required('Song title is required')
    .max(100, 'Title cannot exceed 100 characters'),
  artist: yup
    .string()
    .required('Artist name is required')
    .max(100, 'Artist name cannot exceed 100 characters'),
  album: yup
    .string()
    .max(100, 'Album name cannot exceed 100 characters'),
  genre: yup
    .string()
    .required('Genre is required')
    .oneOf(GENRES, 'Invalid genre'),
  duration: yup
    .number()
    .required('Duration is required')
    .min(1, 'Duration must be at least 1 second')
    .max(7200, 'Duration cannot exceed 2 hours'),
  releaseYear: yup
    .number()
    .min(1900, 'Release year cannot be before 1900')
    .max(new Date().getFullYear() + 1, 'Release year cannot be in the future'),
  rating: yup
    .number()
    .min(1, 'Rating must be between 1 and 5')
    .max(5, 'Rating must be between 1 and 5'),
  lyrics: yup
    .string()
    .max(5000, 'Lyrics cannot exceed 5000 characters'),
  isExplicit: yup.boolean(),
});

const SongForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [tags, setTags] = useState([]);
  const [currentTag, setCurrentTag] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      isExplicit: false,
    },
  });

  useEffect(() => {
    if (isEdit) {
      fetchSong();
    }
  }, [id, isEdit]);

  const fetchSong = async () => {
    try {
      setLoading(true);
      const response = await songsAPI.getSong(id);
      const song = response.data.data.song;
      
      // Reset form with song data
      reset({
        title: song.title,
        artist: song.artist,
        album: song.album || '',
        genre: song.genre,
        duration: song.duration,
        releaseYear: song.releaseYear || '',
        rating: song.rating || '',
        lyrics: song.lyrics || '',
        isExplicit: song.isExplicit,
      });
      
      setTags(song.tags || []);
    } catch (err) {
      setError('Failed to fetch song details');
      console.error('Error fetching song:', err);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');

      // Format duration (convert minutes:seconds to total seconds if needed)
      let duration = data.duration;
      if (typeof duration === 'string' && duration.includes(':')) {
        const [minutes, seconds] = duration.split(':').map(Number);
        if (isNaN(minutes) || isNaN(seconds)) {
          setError('Invalid duration format. Use seconds (e.g., 180) or MM:SS (e.g., 3:00)');
          setLoading(false);
          return;
        }
        duration = minutes * 60 + seconds;
      } else {
        duration = Number(duration);
        if (isNaN(duration)) {
          setError('Duration must be a valid number');
          setLoading(false);
          return;
        }
      }

      const songData = {
        ...data,
        duration,
        releaseYear: data.releaseYear ? Number(data.releaseYear) : undefined,
        rating: data.rating ? Number(data.rating) : undefined,
        tags: tags.filter(tag => tag.trim()),
      };

      // Remove undefined values
      Object.keys(songData).forEach(key => {
        if (songData[key] === undefined || songData[key] === '') {
          delete songData[key];
        }
      });

      if (isEdit) {
        await songsAPI.updateSong(id, songData);
        setSuccess('Song updated successfully!');
      } else {
        await songsAPI.createSong(songData);
        setSuccess('Song created successfully!');
      }

      setTimeout(() => {
        navigate('/songs');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save song');
      console.error('Error saving song:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const formatDurationInput = (value) => {
    // Convert seconds to MM:SS format for display
    if (typeof value === 'number') {
      const minutes = Math.floor(value / 60);
      const seconds = value % 60;
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
    return value;
  };

  if (loading && isEdit) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container component="main" maxWidth="md">
      <Box sx={{ marginTop: 4, marginBottom: 4 }}>
        <Paper elevation={3} sx={{ padding: 4 }}>
          <Typography component="h1" variant="h4" align="center" gutterBottom>
            {isEdit ? 'Edit Song' : 'Add New Song'}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Song Title"
                  {...register('title')}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Artist"
                  {...register('artist')}
                  error={!!errors.artist}
                  helperText={errors.artist?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Album (Optional)"
                  {...register('album')}
                  error={!!errors.album}
                  helperText={errors.album?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.genre}>
                  <InputLabel>Genre</InputLabel>
                  <Controller
                    name="genre"
                    control={control}
                    render={({ field }) => (
                      <Select {...field} label="Genre">
                        {GENRES.map(genre => (
                          <MenuItem key={genre} value={genre}>
                            {genre}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.genre && (
                    <Typography variant="caption" color="error" sx={{ mt: 1, ml: 2 }}>
                      {errors.genre.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Duration (seconds or MM:SS)"
                  {...register('duration')}
                  error={!!errors.duration}
                  helperText={errors.duration?.message || "Enter as seconds (e.g., 180) or MM:SS (e.g., 3:00)"}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Release Year (Optional)"
                  type="number"
                  {...register('releaseYear')}
                  error={!!errors.releaseYear}
                  helperText={errors.releaseYear?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Rating (1-5, Optional)"
                  type="number"
                  inputProps={{ min: 1, max: 5, step: 0.1 }}
                  {...register('rating')}
                  error={!!errors.rating}
                  helperText={errors.rating?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Box>
                  <TextField
                    fullWidth
                    label="Add Tags"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    helperText="Press Enter to add tags"
                  />
                  <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        onDelete={() => handleRemoveTag(tag)}
                        size="small"
                      />
                    ))}
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Lyrics (Optional)"
                  multiline
                  rows={4}
                  {...register('lyrics')}
                  error={!!errors.lyrics}
                  helperText={errors.lyrics?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="isExplicit"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      control={<Checkbox {...field} checked={field.value} />}
                      label="Explicit Content"
                    />
                  )}
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/songs')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading && <CircularProgress size={20} />}
              >
                {loading ? 'Saving...' : (isEdit ? 'Update Song' : 'Create Song')}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default SongForm;
