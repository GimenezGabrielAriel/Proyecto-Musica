import axios from 'axios'
import { useEffect } from 'react';

const SongsApi = ({setListasSongs})=>{
    const getDataSongs = ()=> {
        const URL = 'http://localhost:8000/api/songs'
        axios(URL).then(response => {
            setListasSongs(response.data)
        }).catch((e=> console.log(e)))
    }

    useEffect(()=> {
        getDataSongs()
    },[])

    return (
        <></>
    )

}


export default SongsApi;