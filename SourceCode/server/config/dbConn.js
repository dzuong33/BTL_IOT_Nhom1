const mysql = require('mysql2'); //thư viện mysql

// tạo đối tượng kết nối
const dbConn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'btliot',
});

// thiết lập kết nối
dbConn.connect(function (err) {
    if (err) throw err;
    console.log('mysql connected');
});

module.exports = dbConn