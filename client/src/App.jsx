import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import styles from '.././css/App.module.css'

import SongsApi from './components/SongsApi';
import PlaylistsApi from './components/PlaylistsApi';

import ListaCanciones from './views/ListaCanciones';
import OneSong from './views/OneSong';
import FormSongs from './views/FormSongs';
import UpdateSongsForm from './views/UpdateSongsForm';

import ListaPlaylists from './views/ListaPlaylists';
import OnePlaylist from './views/OnePlaylist';
import FormPlaylist from './views/FormPlaylists';
import UpdatePlaylistForm from './views/UpdatePlaylistForm';

import Home from './views/Home'; 
import NotFound from './components/NotFound';

function App() {
    const [listaSongs, setListasSongs] = useState([]);
    const [listaPlaylists, setListaPlaylists] = useState([]);

    return (
        <>
            <header className={styles.header}>
                <nav className={styles.navBar}> 
                    <NavLink to={'/'} className={styles.link}>Home</NavLink>
                    <span className={styles.separator}> | </span>
                    <NavLink to={'/songs'} className={styles.link}>Listado Canciones</NavLink> 
                    <span className={styles.separator}> | </span>
                    <NavLink to={'/songs/new'} className={styles.link}>Agregar Cancion</NavLink> 
                    <span className={styles.separator}> | </span>
                    <NavLink to={'/playlists'} className={styles.link}>Tus Playlists</NavLink> 
                    <span className={styles.separator}> | </span>
                    <NavLink to={'/playlists/new'} className={styles.link}>Agregar Playlist</NavLink>
                </nav> 
            </header>
            <SongsApi setListasSongs={setListasSongs} /> 
            <PlaylistsApi setListaPlaylists={setListaPlaylists} />
            <Routes>
                <Route path='/' element={<Home />}/>

                <Route path='/songs' element={<ListaCanciones listaSongs={listaSongs}/>}/>
                <Route path='/songs/:id' element={<OneSong listaSongs={listaSongs} setListasSongs={setListasSongs}/> }/>
                <Route path='/songs/new' element={<FormSongs listaSongs={listaSongs} setListasSongs={setListasSongs}/>}/>
                <Route path='/songs/update/:id' element={<UpdateSongsForm listaSongs={listaSongs} setListasSongs={setListasSongs} />}/>

                <Route path='/playlists' element={<ListaPlaylists listaPlaylists={listaPlaylists}/>}/>
                <Route path='/playlists/:id' element={<OnePlaylist listaPlaylists={listaPlaylists} setListaPlaylists={setListaPlaylists}/> }/>
                <Route path='/playlists/new' element={<FormPlaylist listaPlaylists={listaPlaylists} setListaPlaylists={setListaPlaylists}/>}/>
                <Route path='/playlists/update/:id' element={<UpdatePlaylistForm listaPlaylists={listaPlaylists} setListaPlaylists={setListaPlaylists} />}/>

                <Route path='*' element={<NotFound/>}/>
            </Routes>
        </>
    );
}



export default App;