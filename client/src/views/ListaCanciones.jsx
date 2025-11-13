import {Link} from 'react-router-dom'
import styles from '../../css/ListaCanciones.module.css'

const ListaCanciones = ({listaSongs}) => {
  return (
    <div className={styles.container} >
      <h2> Lista de Canciones </h2>
      <ol >
        {listaSongs.map((song, index) => (
          <li key={index}>
            < Link to={`/songs/${song._id}`} className={styles.link}>{song.title} | {song.artist}</Link>
            </li>
        ))}
      </ol>
    </div>
  );
};

export default ListaCanciones;
