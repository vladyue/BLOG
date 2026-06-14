import React, { useMemo, useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Post } from '../components/Post';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import CircularProgress from '@mui/material/CircularProgress';
import { fetchPosts } from '../redux/slices/posts';
import { SERVER_URL } from '../consts';

export const TagPage = () => {
  const { tag } = useParams();
  const dispatch = useDispatch();
  
  const { posts } = useSelector(state => state.posts);
  
  const userData = useSelector((state) => state.auth);
  
  useEffect(() => {
    if (posts.items.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.items.length]);
  
  const filteredPosts = useMemo(() => {
    if (!posts.items || !Array.isArray(posts.items)) return [];
    return posts.items.filter(post => 
      post.tags && Array.isArray(post.tags) &&
      post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
    );
  }, [posts.items, tag]);

  if (posts.status === 'loading') {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" gutterBottom>
          #<strong style={{ color: '#1976d2' }}>{tag}</strong>
        </Typography>
      </Box>
      
      <Grid container spacing={4}>
        <Grid item xs={12}>
          {filteredPosts.length > 0 ? (
            filteredPosts.map((obj) => (
              <Post
                key={obj._id}
                id={obj._id}
                title={obj.title}
                imageUrl={obj.imageUrl ? SERVER_URL + obj.imageUrl : 'https://st4.depositphotos.com/18803028/29742/i/450/depositphotos_297427444-stock-photo-abstract-space-dark-background.jpg'}
                user={obj.user}
                createdAt={obj.createdAt}
                viewsCount={obj.viewsCount}
                commentsCount={obj.commentsCount}
                tags={obj.tags}
                isEditable={userData.data?._id === obj.user._id}
              />
            ))
          ) : (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" color="text.secondary">
                Постов с тегом "#{tag}" нет
              </Typography>
              <Link component={RouterLink} to="/" color="primary" sx={{ mt: 2, display: 'inline-block' }}>
                На главную
              </Link>
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};