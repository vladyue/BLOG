import Avatar from '@mui/material/Avatar';
import { deepPurple } from '@mui/material/colors';
import PersonIcon from '@mui/icons-material/Person';
import styles from './UserInfo.module.scss';
import { SERVER_URL } from '../../consts';

export const UserInfo = ({ avatarUrl, fullName, additionalText }) => {
  return (
    <div className={styles.root}>
      
      <Avatar 
          src={avatarUrl ? SERVER_URL + avatarUrl : undefined}
          className={styles.avatar}
          sx={{ bgcolor: deepPurple[500] }}
      >
          {!avatarUrl && <PersonIcon />}
      </Avatar>
      
      <div className={styles.userDetails}>
        <span className={styles.userName}>{fullName}</span>
        <span className={styles.additional}>{additionalText}</span>
      </div>
    </div>
  );
};


//<img className={styles.avatar} src={avatarUrl ? `http://localhost:4444${avatarUrl}` : 'http://localhost:4444/uploads/IMG_2057.jpg'} alt={fullName} />