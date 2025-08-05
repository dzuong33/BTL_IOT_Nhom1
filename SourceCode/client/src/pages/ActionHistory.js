import React, { useEffect, useState } from 'react';
import _ from 'lodash';

const ActionHistory = ({ relay, setRelay, currentPage1, setCurrentPage1 }) => {
    const [filteredData, setFilteredData] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8688/api/relay')
            .then((response) => response.json())
            .then((data) => {
                setRelay(data);
            })
            .catch((err) => console.log(err));
    }, []);

    const recordsPerPage = 14;
    const lastIndex = currentPage1 * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    const records = relay.slice(firstIndex, lastIndex);
    const npage = Math.ceil(relay.length / recordsPerPage);
    const numbers = [...Array(npage + 1).keys()].slice(1);

    return (
        <div>
            <div className="mt-[10px] ml-[30%]">
                <div className="row">
                    <table className="table table-striped table-bordered w-[60%]">
                        <thead>
                            <tr>
                                <th style={{ backgroundColor: '#808080c7' }}>ID</th>
                                <th style={{ backgroundColor: '#808080c7' }}>TYPE</th>
                                <th style={{ backgroundColor: '#808080c7' }}>State</th>
                            </tr>
                        </thead>

                        <tbody>
                            {(filteredData.length > 0 ? filteredData : records).map((sensor) => (
                                <tr key={sensor.id}>
                                    <td>{sensor.id}</td>
                                    <td>{sensor.relay_id}</td>
                                    <td>{sensor.state}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <nav className="flex justify-end mr-[-20px]">
                    <ul
                        className="pagination"
                        style={{
                            backgroundColor: '#808080c7',
                            position: 'absolute',
                            bottom: '10px',
                            left: '90%',
                            transform: 'translateX(-50%)',
                        }}
                    >
                        {numbers.map((n, i) => {
                            const pagesToShow = 5;
                            const pagesBeforeCurrent = Math.floor(pagesToShow / 2);
                            const pagesAfterCurrent = pagesToShow - pagesBeforeCurrent;

                            if (n === 1 || n === npage || (
                                n >= currentPage1 - pagesBeforeCurrent &&
                                n <= currentPage1 + pagesAfterCurrent
                            )) {
                                return (
                                    <li
                                        className={`page-item ${currentPage1 === n ? 'active' : ''}`}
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
                                (n === 2 && currentPage1 > pagesBeforeCurrent + 1) ||
                                (n === npage - 1 && currentPage1 < npage - pagesAfterCurrent)
                            ) {
                                return (
                                    <li className="page-item" key={i}>
                                        <span className="page-link">...</span>
                                    </li>
                                );
                            }

                            return null;
                        })}
                    </ul>
                </nav>
            </div>
        </div>
    );

    function changeCPage(id) {
        setCurrentPage1(id);
    }
};

export default ActionHistory;
