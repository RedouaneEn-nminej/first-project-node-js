//Ici, on importe une fonctionnalité intégrée de Node.js appelée http.
//Cette bibliothèque contient tout ce qu’il faut pour créer un serveur web.
//On utilise createServer() pour démarrer ce serveur.
const {createServer } = require('node:http');

const hostname='127.0.0.1';
const port=3000;

/* 
createServer(...)
→ crée le serveur.
Chaque fois qu’un utilisateur visite ton serveur, Node.js appelle cette fonction.

(req, res)
req = la requête que le client envoie (ex : “je veux la page d’accueil”).
res = la réponse que le serveur renvoie (ex : “voici le texte Hello World”).

res.statusCode = 200;
→ Dit que tout s’est bien passé (code 200 = succès en HTTP).

res.setHeader('Content-Type', 'text/plain');
→ Indique que le serveur va envoyer du texte simple (pas HTML, pas JSON, juste du texte).

res.end('Hello World');
→ Envoie le message final “Hello World” au client et ferme la connexion.
*/
const server= createServer((req, res)=>{
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World\n');
});



server.listen(port,hostname,()=>{
    console.log(`Server running at http://${hostname}:${port}/`);
});

/* 
server.listen() dit à Node.js :
“Commence à écouter les requêtes sur l’adresse 127.0.0.1 et le port 3000.”
La fonction à l’intérieur (() => { ... }) s’exécute une fois que le serveur démarre avec succès.
*/