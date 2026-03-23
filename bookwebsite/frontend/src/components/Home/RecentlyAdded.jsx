import React, { useState, useEffect } from 'react';
import axios from "axios";

const RecentlyAdded = () => {
  const [data, setData] = useState(null);  // Initialize state with null

  useEffect(() => {
    const fetchData = async () => {  // Renamed function to fetchData
      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-recent-books");
        console.log(response.data);  // Log only the data part of the response
        setData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="mt-8 px-4">
      <h4 className='text-3xl text-yellow-100'>Recently added books</h4>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
    </div>
  );
};

export default RecentlyAdded;
