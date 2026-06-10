const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZGFyc2guZHViZXlfY3MyM0BnbGEuYWMuaW4iLCJleHAiOjE3ODEwNzcxMjEsImlhdCI6MTc4MTA3NjIyMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjRlNTRiNjg5LWNmNGQtNGRjZS1hMWQ0LWIyZTVkMmZmZmExYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFkYXJzaCBrdW1hciBkdWJleSIsInN1YiI6ImQ5ZTI2ODg5LWE5YzMtNGEwZi1hY2E5LTBmZWJhNzZiNjhhNCJ9LCJlbWFpbCI6ImFkYXJzaC5kdWJleV9jczIzQGdsYS5hYy5pbiIsIm5hbWUiOiJhZGFyc2gga3VtYXIgZHViZXkiLCJyb2xsTm8iOiIyMzE1MDAwMDg3IiwiYWNjZXNzQ29kZSI6IlJQc2dZdCIsImNsaWVudElEIjoiZDllMjY4ODktYTljMy00YTBmLWFjYTktMGZlYmE3NmI2OGE0IiwiY2xpZW50U2VjcmV0IjoiZVNKQmFSRm5mQWpnakVkUyJ9.mHw3IEHuJdpmrm7CAZNwcbmFB9IY-9iey7NpKzXGk2g";

async function Log(stack, level, packageName, message) {
    try {
        const response = await axios.post(
            "http://20.244.56.144/evaluation-service/logs",
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        console.log(response.data);
        return response.data;

    } catch (error) {
        console.log(error.response?.status);
        console.log(error.response?.data);
    }
}

module.exports = Log;