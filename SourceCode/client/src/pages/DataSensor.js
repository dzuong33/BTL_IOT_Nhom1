import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { Socket } from 'socket.io-client';
const DataSensor = ({
    dataSensor,
    setDataSensor,
    currentPage,
    setCurrentPage,
}) => {
    const [filteredData, setFilteredData] = useState([]);
    const [sortField, setSortField] = useState(null);
    const [sortOrder, setSortOrder] = useState('asc');
    const [searchValue, setSearchValue] = useState('');
    const [searchField, setSearchField] = useState('temp');
    useEffect(() => {
        fetch('http://localhost:8688/api/sensordata')
            .then((response) => response.json())
            .then((data) => {
                setDataSensor(data);
            })
            .catch((err) => console.log(err));
    }, []);
    const handleSort = (field) => {
        let newSortOrder = 'asc';
        if (sortField === field && sortOrder === 'asc') {
            newSortOrder = 'desc';
        }
        const sortedData = _.orderBy(dataSensor, field, newSortOrder);
        setDataSensor(sortedData);
        setSortField(field);
        setSortOrder(newSortOrder);
    };
    const formatISO8601ToDateTime = (isoString) => {
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Thêm 0 đầu tiên nếu tháng < 10
        const day = String(date.getDate()).padStart(2, '0'); // Thêm 0 đầu tiên nếu ngày < 10
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
    };
  //  const filteredData = _.filter([1,2,3,4,5], (x) => {if(x%2==0) return true else return false}})
    const handleSearch = () => {
        const filteredData = _.filter(dataSensor, (sensor) => {
            const { temp, humi, light, date } = sensor;
            const searchValueInteger = parseInt(searchValue, 10);
            let fieldToSearch = '';
            switch (searchField) {
                case 'temp':
                    fieldToSearch = temp;
                    break;
                case 'humi':
                    fieldToSearch = humi;
                    break;
                case 'light':
                    fieldToSearch = light;
                    break;
                case 'datetime':
                    fieldToSearch = formatISO8601ToDateTime(date);
                    break;
                default:
                    fieldToSearch = '';
                    break;
            }
            if (searchField === 'datetime') {
                return fieldToSearch.includes(searchValue);
            } else if (typeof fieldToSearch === 'number') {
                return fieldToSearch === searchValueInteger;
            }

            return false;

        });

        setFilteredData(filteredData);
        setCurrentPage(1);
    };

    // const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 9;  
    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    const records = dataSensor.slice(firstIndex, lastIndex);
    const npage = Math.ceil(dataSensor.length / recordsPerPage);
    const numbers = [...Array(npage + 1).keys()].slice(1);
    return (
        <div>
            <div className="mt-[30px] ml-[34%]">
                <div className="row">
                    <table className="table table-striped table-bordered w-[60%] h-[100%]">
                        <thead> 
                            <tr>
                                <th onClick={() => handleSort('id')}>ID</th>
                                <th onClick={() => handleSort('temp')}>Temperature</th>
                                <th onClick={() => handleSort('humi')}>Humidity</th>
                                <th onClick={() => handleSort('light')}>Light</th>
                                <th onClick={() => handleSort('db')}>Dust</th>
                            </tr>
                            <tr>
                                <td style={{ position: 'absolute', top: '5%', left: '29%', transform: 'translateX(-50%)' }}>
                                    <input
                                        type="text"
                                        value={searchValue}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                    />
                                    <select
                                        value={searchField}
                                        onChange={(e) => setSearchField(e.target.value)}
                                        style={{
                                            marginLeft: '3px',
                                            padding: '3px',
                                            border: '2px solid #a68d8d',
                                            backgroundColor: '#6e757a',
                                            color: 'white',
                                            borderRadius: '10px',
                                        }}
                                    >

                                        <option value="temp">Temperature</option>
                                        <option value="humi">Humidity</option>
                                        <option value="light">Light</option>
                                    </select>
                                    <button onClick={handleSearch} style={{ marginLeft: '3px', padding: '3px', border: '2px solid #a68d8d', backgroundColor: '#6e757a', color: 'white', borderRadius: '10px' }}>Search</button>
                                </td>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredData.length > 0 ? filteredData.map((sensor) => (
                                <tr key={sensor.id} className='p-[1px]'>
                                    <td>{sensor.id}</td>
                                    <td>{sensor.temp}</td>
                                    <td>{sensor.humi}</td>
                                    <td>{sensor.light}</td>
                                    <td>{sensor.db}</td>
                                </tr>
                            )) : records.map((sensor) => (
                                <tr key={sensor.id} className='p-[1px]'>
                                    <td>{sensor.id}</td>
                                    <td>{sensor.temp}</td>
                                    <td>{sensor.humi}</td>
                                    <td>{sensor.light}</td>
                                    <td>{sensor.db}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>

                    <nav className="flex justify-end mr-[20px]">
                        <ul className="pagination" style={{ position: 'absolute', bottom: '10px', left: '90%', transform: 'translateX(-50%)' }}>
                            {numbers.map((n, i) => {
                                // Tính toán số trang cần hiển thị trước và sau trang hiện tại
                                const pagesToShow = 5; // Số trang liền kề (không tính trang hiện tại)
                                const pagesBeforeCurrent = Math.floor(
                                    pagesToShow / 2,
                                );
                                const pagesAfterCurrent =
                                    pagesToShow - pagesBeforeCurrent;
                                if (n === 1) {
                                    // Hiển thị trang đầu tiên
                                    return (
                                        <li
                                            className={`page-item ${currentPage === n
                                                ? 'active'
                                                : ''
                                                }`}
                                            key={i}
                                        >
                                            <a
                                                href="#"
                                                className="page-link"
                                                onClick={() => changeCPage(n)}
                                            >
                                                {n}
                                            </a>
                                        </li>
                                    );
                                }

                                if (n === npage) {
                                    // Hiển thị trang cuối cùng
                                    return (
                                        <li
                                            className={`page-item ${currentPage === n
                                                ? 'active'
                                                : ''
                                                }`}
                                            key={i}
                                        >
                                            <a
                                                href="#"
                                                className="page-link"
                                                onClick={() => changeCPage(n)}
                                            >
                                                {n}
                                            </a>
                                        </li>
                                    );
                                }

                                if (
                                    n >= currentPage - pagesBeforeCurrent &&
                                    n <= currentPage + pagesAfterCurrent &&
                                    n !== 1 &&
                                    n !== npage
                                ) {
                                    // Hiển thị trang hiện tại và các trang liền kề
                                    return (
                                        <li
                                            className={`page-item ${currentPage === n
                                                ? 'active'
                                                : ''
                                                }`}
                                            key={i}
                                        >
                                            <a
                                                href="#"
                                                className="page-link"
                                                onClick={() => changeCPage(n)}
                                            >
                                                {n}
                                            </a>
                                        </li>
                                    );
                                }

                                if (
                                    (n === 2 &&
                                        currentPage > pagesBeforeCurrent + 1) ||
                                    (n === npage - 1 &&
                                        currentPage < npage - pagesAfterCurrent)
                                ) {
                                    // Hiển thị dấu chấm ba (...) nếu cần
                                    return (
                                        <li className="page-item" key={i}>
                                            <span className="page-link">
                                                ...
                                            </span>
                                        </li>
                                    );
                                }

                                return null; // Ẩn các ô pagination khác
                            })}
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );

    function changeCPage(id) {
        setCurrentPage(id);
    }
};

export default DataSensor;
