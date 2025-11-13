import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import NotFound from "../components/NotFound";


const OneSong = ({listaSongs, setListasSongs})=> {
    const [person, setPerson] = useState({})
    const [error, setError] = useState('')
    const {id} = useParams();
    const URL = `http://localhost:8000/api/songs/${id}`
    const navigate = useNavigate();
    const getData = ()=>{
        axios(URL).then(response => 
            setPerson(response.data)
        ).catch(
            e=> setError(e)
        )
    }

    useEffect(()=>{
        getData()
    },[])

    if(error){
        return <NotFound/>
    }


    const deleteOne =()=>{
        axios.delete(URL).then(
            response => {

                setListasSongs(listaSongs.filter(song => song._id != id ))
                navigate('/songs')
            } 
        ).catch(
            e => console.log(e)
        )
    }

    const updateSong = ()=>{
        navigate(`/songs/update/${id}`)
    }

    return(
        <div>
                <h2>Detalle de cancion</h2>
                <p>Titulo: {person.title}</p>
                <p>Artista: {person.artist}</p>
                <p>Lanzamiento: {person.yearOfRealease}</p>
                <p>Genero: {person.genre}</p>
                <button onClick={deleteOne}>Eliminar</button> | <button onClick={updateSong}>Editar</button>
        </div>
    )
}

export default OneSong;