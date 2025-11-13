import {Router} from 'express'
import playlistController from '../controllers/playlists.controller.js'


const playlistRoutes = Router();

playlistRoutes.get('/', playlistController.getAll)
playlistRoutes.post('/', playlistController.createOne)
playlistRoutes.get('/:id', playlistController.getOne)
playlistRoutes.delete('/:id', playlistController.deleteOne)
playlistRoutes.put('/:id', playlistController.updateOne)

export default playlistRoutes;