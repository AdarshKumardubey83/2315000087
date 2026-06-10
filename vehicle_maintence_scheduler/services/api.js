const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZGFyc2guZHViZXlfY3MyM0BnbGEuYWMuaW4iLCJleHAiOjE3ODEwNzcxMjEsImlhdCI6MTc4MTA3NjIyMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjRlNTRiNjg5LWNmNGQtNGRjZS1hMWQ0LWIyZTVkMmZmZmExYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFkYXJzaCBrdW1hciBkdWJleSIsInN1YiI6ImQ5ZTI2ODg5LWE5YzMtNGEwZi1hY2E5LTBmZWJhNzZiNjhhNCJ9LCJlbWFpbCI6ImFkYXJzaC5kdWJleV9jczIzQGdsYS5hYy5pbiIsIm5hbWUiOiJhZGFyc2gga3VtYXIgZHViZXkiLCJyb2xsTm8iOiIyMzE1MDAwMDg3IiwiYWNjZXNzQ29kZSI6IlJQc2dZdCIsImNsaWVudElEIjoiZDllMjY4ODktYTljMy00YTBmLWFjYTktMGZlYmE3NmI2OGE0IiwiY2xpZW50U2VjcmV0IjoiZVNKQmFSRm5mQWpnakVkUyJ9.mHw3IEHuJdpmrm7CAZNwcbmFB9IY-9iey7NpKzXGk2g";

async function getDepots() {

    const res = await axios.get(
        "http://4.224.186.213/evaluation-service/depots",
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        }
    );

    return res.data.depots;
}

async function getVehicles() {

    const res = await axios.get(
        "http://4.224.186.213/evaluation-service/vehicles",
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        }
    );

    return res.data.vehicles;
}

module.exports = {
    getDepots,
    getVehicles
};