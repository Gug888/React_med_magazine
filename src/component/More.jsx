import React from "react"
export const More=React.memo(({clone})=>{
return(<div>

    {clone.map(elm=>elm.done?
<table className="table table-bordered table-primary">
<thead><tr>
    <th>Name</th>
    <th>Price</th>
    <th>Count</th>
    <th>Tablets</th>
    <th>Abouth</th>
    <th>Company</th>
    </tr></thead>
    <tbody>
        {clone.map(elm=>{
            return(<tr key={elm.id}>
                <td>{elm.name}</td>
                <td>{elm.price}</td>
                <td>{elm.count} </td>
                <td>{elm.quantity}</td>
                <td>{elm.description}</td>
                <td>{elm.company}</td>
                
            </tr>)
        })}
    </tbody>
</table>
:<></>
)}

</div>
)
})