const http = require('http');
const getUsers = require('./modules/users.js');

const server = http.createServer((request, response) => {
    const url = request.url;

    if (url === '/?users') {
        try {
            response.writeHead(200, "OK", { 'Content-Type': 'application/json' });
            response.end(getUsers());
        } catch (error) {
            response.writeHead(500, "ERROR", { 'Content-Type': 'text/plain' });
            response.end('Internal Server Error');
        }
        return;
    }

    if (url.startsWith('/?hello=')) {
        const name = url.substring('/?hello='.length);
        if (name) {
            response.writeHead(200, "OK", { 'Content-Type': 'text/plain' });
            response.end(`Hello, ${name}.`);
        } else {
            response.writeHead(400, "ERROR", { 'Content-Type': 'text/plain' });
            response.end('Enter a name');
        }
        return;
    }

    if (url === '/') {
        response.writeHead(200, "OK", { 'Content-Type': 'text/plain' });
        response.end('Hello, World!');
        return;
    }
    
    response.writeHead(500);
    response.end();
});

server.listen(3003, '127.0.0.1', () => {
    console.log(`Сервер запущен по адресу http://127.0.0.1:3003`);
});