import React, {useEffect, useState} from 'react';
import CategData  from "./CategData.js";
import {FaTrash} from "react-icons/fa";
import CategoryForm from "./CategoryForm.jsx"; 

function CategoryList(props) {
    const [cats,setCats]=useState([]);
    useEffect(() => {
        setCats(CategData);
    }, []);
    const deleteFunc=(index)=>{
        setCats(cats.filter((cat,i)=>i!==index));
    }
    const addCateg = (formData)=>{
        let newCats = [...cats];
        let index=formData.id ?? -1;
        if (index <  0) {
            newCats.push(formData);
        } else {
            // newMaterial[index] = formData;
        }
        setCats(newCats);
        // setShowForm(false);
    }
    
    return (
        <>
            <CategoryForm addMaterial={addCateg}/>
            <h1>קטגוריות</h1>
            <table style={{width:"100%",textAlign:"center",fontWeight:"bold"}}>
                <thead>
                <tr>
                    <th>שם</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                    {cats.map((cat,index)=>
                        <tr style={{backgroundColor:`${cat.Color}`}}>
                            <td style={{padding:"10px",color:"white"}}>
                                {cat.name}
                            </td>
                            <td>
                                <FaTrash onClick={() => {deleteFunc(index)}}/>
                            </td>
                        </tr>)}
                </tbody>
            </table>
        </>
    );
}

export default CategoryList;