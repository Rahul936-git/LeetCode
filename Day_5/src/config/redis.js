const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-11876.c261.us-east-1-4.ec2.redns.redis-cloud.com',
        port: 11876
    }
});

module.exports = redisClient;