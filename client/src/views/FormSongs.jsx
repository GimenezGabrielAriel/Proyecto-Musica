import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FormSongs = ({listaSongs, setListasSongs})=>{
    const [data, setData] = useState({
        title : "",
        artist : "",
        yearOfRealease : 0,
        genre : ""
    })
    const [errors, setErrors] = useState(
        {

        }
    )

    const navigate = useNavigate();

    const updateState = (e)=>{
        setData({...data, [e.target.name]: e.target.value})
    }


    const addSong = (e) =>{
        e.preventDefault();
        const URL = 'http://localhost:8000/api/songs'
            // xxxxx Espacio para validations xxxx

        axios.post(URL,data).then(
            response => {
                setListasSongs([...listaSongs, response.data])
                navigate('/songs')
            }

        ).catch(
            e=> 
                setErrors(e.response.data.errors)

        )
    }

    return(

        <div>
            <h2>Agregar nueva Canción</h2>
            <form onSubmit={(e) =>addSong(e) }>
                <div>
                    <label htmlFor="title" >Titulo:</label>
                    <input type="text" name="title" id="title" value={data.title} onChange={(e)=>{ updateState(e)}} />
                    {errors.title  && <p style={{color : "red"}}>{errors.title}</p>}
                </div>
                <div>
                    <label htmlFor="artist" >Artista:</label>
                    <input type="text" name="artist" id="artist" value={data.artist}  onChange={(e)=>{ updateState(e)}}/>
                    {errors.artist  && <p style={{color : "red"}}>{errors.artist}</p>}
                </div>
                <div>
                    <label htmlFor="yearOfRealease" >Lanzamiento:</label>
                    <input type="text" name="yearOfRealease" id="yearOfRealease" value={data.yearOfRealease}  onChange={(e)=>{ updateState(e)}}/>
                    {errors.yearOfRealease  && <p style={{color : "red"}}>{errors.yearOfRealease}</p>}
                </div>
                <div>
                    <label htmlFor="genre" >Genero:</label>
                    <input type="text" name="genre" id="genre"  value={data.genre}  onChange={(e)=>{ updateState(e)}}/>
                    {errors.genre  && <p style={{color : "red"}}>{errors.genre}</p>}
                </div>
                <button>Enviar</button>
            </form>
        </div>
    )
}

export default FormSongs;