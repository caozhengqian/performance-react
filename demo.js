import http from 'http';
import memeye from 'memeye';
memeye()
let leakArray = []
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    leakArray.push(Math.random());
    res.end('hello, memory leak!');
  }
});
server.listen(4000);