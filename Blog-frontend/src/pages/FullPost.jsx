import axios from "../axios.js";
import { Post } from "../components/Post";
import { Index } from "../components/AddComment";
import { CommentsBlock } from "../components/CommentsBlock";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Markdown from 'react-markdown';
import { useSelector } from "react-redux";
import { SERVER_URL } from "../consts.js";

export const FullPost = () => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { id } = useParams();
    const userProfileData = useSelector(state => state.auth.data);
    const [commentSent, setCommentSent] = useState(false);
    
    useEffect(() => {
        axios.get(`/posts/${id}`)
        .then((res) => {
            setData(res.data);
            setIsLoading(false);
            console.log(res.data);
        })
        .catch((err) => {
            console.warn(err);
            alert('Ошибка при получении статьи')
        });
    }, [commentSent]);

    if(isLoading) {
        return <Post isLoading={isLoading} isFullPost />
    }

    return (
        <>
            <Post
                id={data.doc.id}
                title={data.doc.title}
                imageUrl={data.doc.imageUrl ? SERVER_URL + data.doc.imageUrl : 'https://st4.depositphotos.com/18803028/29742/i/450/depositphotos_297427444-stock-photo-abstract-space-dark-background.jpg'}
                user={data.doc.user}
                createdAt={data.doc.createdAt}
                viewsCount={data.doc.viewsCount}
                commentsCount={data.comments.length}
                tags={data.doc.tags}
                isFullPost
            >
                <Markdown>{data.doc.text}</Markdown>
            </Post>
            <CommentsBlock

                items={data.comments.map((comment) => {
                    return (
                        {
                            user: {
                                fullName: comment.userId.fullName,
                                avatarUrl: comment.userId.avatarUrl
                            },
                            text: comment.commentText
                        }
                    );
                })}

                isLoading={false}
            >
                <Index user={userProfileData} id={id} setCommentSent={setCommentSent} commentSent={commentSent} />
            </CommentsBlock>
        </>
    );
};
