const express = require('express'); 
const mqtt = require('mqtt'); 
const app = express();
const port = 8688;
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');

const dbConn = require('./config/dbConn');

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/data', express.static('data')); 

const server = require('http').Server(app);
const io = require('socket.io')(server, {
    cors: {
        origin: 'http://localhost:3000',
    },
}); 

server.listen(port); 

const fs = require('fs');

const client = mqtt.connect('mqtts://7e44c054e3384872bc6b019a4185eb18.s1.eu.hivemq.cloud:8883', {
    username: 'iec-local',
    password: 'Aa12345678',
    rejectUnauthorized: false,
});

let temp_data = 0, humi_data = 0, light_data = 0, db_data = 0;

client.on('connect', function () {
    console.log('✅ MQTT connected to HiveMQ Cloud');

    client.subscribe('sensor', function (err) {
        if (err) {
            console.error('❌ Failed to subscribe to sensor topic:', err.message);
        } else {
            console.log('📡 Subscribed to topic: sensor');
        }
    });

    client.subscribe('relay', function (err) {
        if (err) {
            console.error('❌ Failed to subscribe to relay topic:', err.message);
        } else {
            console.log('📡 Subscribed to topic: relay');
        }
    });
});

client.on('message', function (topic, message) {

    console.log(`📨 Message from topic [${topic}]: ${message.toString()}`);
    

    if(topic == 'sensor'){
        const data = JSON.parse(message); 
        temp_data = Math.floor(Math.round(data.temp));
        humi_data = data.humi;
        light_data = Math.floor(Math.round(5000 / data.light));
        db_data = data.db;
        var sql =
            'insert into sensordata(temp,humi,light,db) values (' +
            temp_data +
            ' , ' +
            humi_data +
            ' ,' +
            light_data+
            ' ,' +
            db_data +
            ')';
        dbConn.query(sql, function (err) {
            console.error(err)
            console.log(
                    ' temp: ' +
                        temp_data +
                    ' ,humi: ' +
                        humi_data +
                    ', light: ' +
                        light_data +
                //  ', db:', +
                //      db_data +
                    ' '
                );
        });
    }
    
    if(topic == 'relay'){
        const data = JSON.parse(message); 
        var state_1 = data.state_1;
        var state_2 = data.state_2;
        var state_3 = data.state_3;
        console.log(state_1, state_2,state_3);
    }

    io.emit('temp', temp_data);
    io.emit('humi', humi_data);
    io.emit('light', light_data);

});
 
io.on('connection', function (socket) {
    socket.on('control_relay_1', function (state1) { 
        if (state1 == '1') {
            client.publish('relay_1', '1'); 
            dbConn.query( 
                "insert into relay(relay_id, state) value ( 'LED' , 'ON') ",
            );
        } else {
            client.publish('relay_1', '0');
            dbConn.query( 
                "insert into relay(relay_id, state) value ( 'LED' , 'OFF') ",
            );
        }
    });

    socket.on('control_relay_2', function (state2) {
        if (state2 == '1') {
            client.publish('relay_2', '1');
            dbConn.query(
                "insert into relay(relay_id, state) value ( 'FAN' , 'ON') ",
            );
        } else {
            client.publish('relay_2', '0');
            dbConn.query(
                "insert into relay(relay_id, state) value ( 'FAN' , 'OFF') ",
            );
        }
    });

    socket.on('control_relay_3', function (state3) {
        if (state3 == '1') {
            client.publish('relay_3', '1');
            dbConn.query(
                "insert into relay(relay_id, state) value ( 'LED2' , 'ON') ",
            );
        } else {
            client.publish('relay_3', '0');
            dbConn.query(
                "insert into relay(relay_id, state) value ( 'LED2' , 'OFF') ",
            );
        }
    });
});

const sensor = require('./routes/Sensordata');
const relay = require('./routes/Relay');
app.use('/api/sensordata', sensor);
app.use('/api/relay', relay);
