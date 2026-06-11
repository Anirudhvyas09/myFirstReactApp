import React from 'react'
import '../css/bodyy.css'

const arr = ["1","Ansh dube", "Ansh@gmail.com","Developer" ]

const Bodyy = () => {
  return (
     <div className="body-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
     
        {
            arr.map((element, index)=>(
         <tr key={index}>
            <td>{element[0]}</td>
            <td>{element[1]}</td>
            <td>{element[2]}</td>
            <td>{element[3]}</td>
          </tr>
            ))
        }
          
        </tbody>
      </table>
    </div>
  )
}

export default Bodyy;