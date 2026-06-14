import { Card, CardContent, Avatar, Typography, Box, Divider, IconButton } from '@mui/material';
import { deepPurple } from '@mui/material/colors';
import { SERVER_URL } from '../../consts';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect } from 'react';
import axios from '../../axios';

export const ProfileBlock = ({ user, isLoading = false }) => {
    const [avatar, setAvatar] = useState(user?.avatarUrl);

    const handleAvatarChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                alert('Выберите изображение.');
                return;
            }

            const secondsNow = Date.now();
            const ext = file.name.split('.').pop();
            const newFileName = `${secondsNow}.${ext}`;
            const newFile = new File([file], newFileName, { type: file.type });

            const formData = new FormData();
            formData.append('image', newFile);
            try {
                const { data } = await axios.post('/upload/avatar', formData);
                event.target.value = '';
                setAvatar(data.url);

                const dataUrl = { url: data.url };
                const newAvatarUrl = await axios.patch(`/auth`, dataUrl);
                console.log(newAvatarUrl);

            } catch(err) {
                console.warn(err)
            }
            
        }
    };

    const handleAvatarDelete = async () => {
        const dataUrl = { url: null };
        const newAvatarUrl = await axios.patch(`/auth`, dataUrl);
        console.log(newAvatarUrl);
        setAvatar(null);
    };

    useEffect(() => {
        if (user?.avatarUrl) {
            setAvatar(user.avatarUrl);
        }
    }, [user?.avatarUrl]);

    if (isLoading) {
        return (
            <Card sx={{ mb: 2 }}>
                <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ width: 80, height: 80, bgcolor: deepPurple[500] }} />
                        <Box sx={{ ml: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Загрузка...
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card sx={{ mb: 2, boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' }}>
            <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                    <Box sx={{ position: 'relative', display: 'inline-block' }}>
                        <Avatar 
                            src={avatar ? SERVER_URL + avatar : undefined}
                            sx={{ width: 120, height: 120, mb: 2, bgcolor: deepPurple[500] }}
                        />
                        <IconButton
                            component="label"
                            sx={{
                                position: 'absolute',
                                bottom: 0,
                                right: 0,
                                backgroundColor: 'white',
                                '&:hover': { backgroundColor: '#f0f0f0' }
                            }}
                        >
                            <PhotoCamera />
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={handleAvatarChange}
                            />
                        </IconButton>
                        {avatar && (
                            <IconButton
                                sx={{
                                    position: 'absolute',
                                    top: -10,
                                    right: -10,
                                    backgroundColor: 'white',
                                    width: 28,
                                    height: 28,
                                    '&:hover': { backgroundColor: '#f0f0f0' }
                                }}
                                onClick={handleAvatarDelete}
                            >
                                <CloseIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                        )}
                    </Box>
                    
                    <Typography variant="h6" gutterBottom>
                        {user?.fullName || 'Гость 👤'}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        {user?.email || '• Войдите в систему •'}
                    </Typography>
                    
                    {user?.about && (
                        <>
                            <Divider sx={{ my: 2, width: '100%' }} />
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                {user.about}
                            </Typography>
                        </>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};