import styles from "./AddComment.module.scss";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from '../../axios.js';
import { deepPurple } from '@mui/material/colors';
import { SERVER_URL } from "../../consts.js";

export const Index = ({ user, id, setCommentSent, commentSent }) => {
    const [commentValue, setCommentValue] = useState('');

    const handleClick = async () => {
        try {
            const commentData = {
                commentText: commentValue,
                userId: user._id,
                postId: id
            }

            const data = await axios.post('/addComment', commentData);

            console.log('Comment created: ', data);

            alert('Комментарий отправлен!');
            
            setCommentValue('');

            setCommentSent(!commentSent);

        } catch(err) {
            console.warn(err);

            if(err.response.data.message === 'Нет доступа') {
                alert('Для того, чтобы оставить комментарий, необходимо зарегистрироваться');
            } else if(err.response.data[0].msg === 'Напишите текст комментария') {
                alert('Напишите текст комментария');
            }
        }
    };

    return (
        <>
            <div className={styles.root}>
                <Avatar
                    src={user?.avatarUrl ? SERVER_URL + user.avatarUrl : undefined}
                    classes={{ root: styles.avatar }}
                    sx={{ bgcolor: deepPurple[500] }}
                />
                <div className={styles.form}>
                    <TextField
                        label="Написать комментарий"
                        variant="outlined"
                        maxRows={10}
                        value={commentValue}
                        multiline
                        fullWidth
                        onChange={(e) => setCommentValue(e.target.value)}
                    />
                    <Button onClick={handleClick} variant="contained">Отправить</Button>
                </div>
            </div>
        </>
    );
};
