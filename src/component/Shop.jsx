import React from "react"
import { useForm } from "react-hook-form";
export const Shop=React.memo(({change,search,company,selec,mag})=>{

return(<div>
<input type="text" className="form-control" placeholder="search your medicine.." onChange={(e)=>search(e.target.value)}/>

<select className='form-control'  onChange={(e)=>selec(e.target.value)}>
    <option hidden>Choose Company Medicine</option>
    {company.map((elm,i)=>{
    return(<option key={i} value={elm}>{elm}</option>)
})}
</select>
<table className="table table-primary table-bordered">
    <thead>
        <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Count</th>
            <th>Quantity</th>
            <th>More</th>
        </tr>
    </thead>
    <tbody>
     {mag.map(elm=>{
                return(
                    <tr key={elm.id}>
                    <td>{elm.name}</td>
                        <td>{elm.price}</td>
                        <td>{elm.count}</td>
                        <td>{elm.quantity} </td>
                        <td><button className="btn btn-success" onClick={()=>change(elm)}>See More</button></td>
                    </tr>
                    )
     })}

    </tbody>
</table>
        </div>
)
})