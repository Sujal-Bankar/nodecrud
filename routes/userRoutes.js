const express = require('express');
const { createUser, getUsers, getUser, updateUser, deleteUser } = require('../controller/userController');
const routes = express.Router();

routes.post('/addUser',createUser);
routes.get('/getUsers',getUsers);
routes.get('/getUser/:id',getUser);
routes.post('/updateUser/:id',updateUser);
routes.post('/deleteUser/:id',deleteUser);
module.exports = routes;