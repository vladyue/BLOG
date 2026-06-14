import { useState } from 'react';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Login.module.scss';
import { selectIsAuth } from '../../redux/slices/auth';
import { useForm } from 'react-hook-form';
import { fetchRegister } from '../../redux/slices/auth';
import { useNavigate } from 'react-router-dom';
import { deepPurple } from '@mui/material/colors';
import IconButton from '@mui/material/IconButton';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import axios from '../../axios.js';
import { SERVER_URL } from '../../consts.js';

export const Registration = () => {
    const dispatch = useDispatch();
    const isAuth = useSelector(selectIsAuth);
    const navigate = useNavigate();
    const [avatarUrl, setAvatarUrl] = useState(null);

    const { register, handleSubmit, formState: { errors, isValid } } = useForm({
        defaultValues: {
            fullName: '',
            email: '',
            password: ''
        },
        mode: 'onChange'
    });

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
            const { data } = await axios.post('/upload/avatar', formData);
            event.target.value = '';
            setAvatarUrl(data.url);
        }
    };

    const handleAvatarDelete = () => {
        setAvatarUrl(null);
    };

    const onSubmit = async (values) => {
        const registerData = {
            ...values,
            avatarUrl: avatarUrl
        };
        
        const data = await dispatch(fetchRegister(registerData));
        
        if(!data.payload) {
            alert('Не удалось зарегистрироваться!');
        }

        if('token' in data.payload) {
            window.localStorage.setItem('token', data.payload.token);
        }
    };

    if(isAuth) {
        navigate(-1);
    }

    return (
        <Paper classes={{ root: styles.root }}>
            <Typography classes={{ root: styles.title }} variant="h5">
                Создание аккаунта
            </Typography>
            <div className={styles.avatar}>
                <Box sx={{ position: 'relative', display: 'inline-block' }}>
                    <Avatar 
                        sx={{ width: 100, height: 100, bgcolor: deepPurple[500] }}
                        src={avatarUrl ? SERVER_URL + avatarUrl : undefined}
                    />
                    <IconButton
                        component="label"
                        sx={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            backgroundColor: 'white'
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
                    {avatarUrl && (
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
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <TextField 
                    error={Boolean(errors.fullName?.message)}
                    helperText={errors.fullName?.message}
                    className={styles.field} 
                    {...register('fullName', {required: 'Укажите ваше имя'})} 
                    label="Полное имя" 
                    fullWidth />
                <TextField 
                    error={Boolean(errors.email?.message)}
                    helperText={errors.email?.message}
                    className={styles.field} 
                    {...register('email', {required: 'Укажите Email'})} 
                    label="Email" 
                    fullWidth />
                <TextField 
                    error={Boolean(errors.password?.message)}
                    helperText={errors.password?.message}
                    className={styles.field} 
                    {...register('password', {required: 'Укажите пароль'})} 
                    label="Пароль" 
                    type="password"
                    fullWidth />
                <Button disabled={!isValid} type='submit' size="large" variant="contained" fullWidth>
                    Зарегистрироваться
                </Button>
            </form>
        </Paper>
    );
};