import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import { useEffect, useState, useMemo } from 'react';
import { Post } from '../components/Post';
import { TagsBlock } from '../components/TagsBlock';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, fetchTags } from '../redux/slices/posts.js';
import { ProfileBlock } from '../components/UserInfo/userProfile.jsx';
import { SERVER_URL } from '../consts.js';

export const Home = () => {
    const dispatch = useDispatch();
    const { posts, tags } = useSelector(state => state.posts);
    const userData = useSelector((state) => state.auth);
    const [tabValue, setTabValue] = useState(0);
    const isPostsLoading = posts.status === 'loading';
    const isTagsLoading = tags.status ==='loading';
    const isLoadingProfile = userData.status === 'loading' ? true : false;

    console.log(posts)

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const popularPosts = useMemo(() => {
        if(posts.items.length === 0) {
            return null;
        } else {
            return [...posts.items].sort((a, b) => b.viewsCount - a.viewsCount);
        }
    }, [posts.items.length]);

    useEffect(() => {
        dispatch(fetchPosts());
        dispatch(fetchTags());
    }, []);

  return (
    <>
        <Tabs style={{ marginBottom: 15 }} value={tabValue} onChange={(handleTabChange)} aria-label="basic tabs example">
            <Tab label="Новые" />
            <Tab label="Популярные" />
        </Tabs>
        <Grid container spacing={4}>
            <Grid xs={8} item>
                {(isPostsLoading ? [...Array(5)] : tabValue === 0 ? posts.items : popularPosts).map((obj, index) => (
                    isPostsLoading ? <Post isLoading={true} /> : 
                  <Post
                      key={index}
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
                ))}
            </Grid>
            <Grid xs={4} item>
                <TagsBlock items={tags.items} isLoading={isTagsLoading} />
                <ProfileBlock user={userData.data} isLoading={isLoadingProfile} />
            </Grid>
        </Grid>
    </>
  );
};
