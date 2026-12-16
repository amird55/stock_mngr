import React, {useEffect, useState} from 'react';
import CategData  from "./CategData.js";
import {FaTrash} from "react-icons/fa";
import CategoryForm from "./CategoryForm.jsx"; 

function CategoryList(props) {
    const [showForm, setShowForm] = useState(false);
    const showAddForm = () => {
        setItemToEdit({id:-1,name:'',Color:''});
        setShowForm(true);
    }
    const hideForm = () => {
        setShowForm(false);
    }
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
            newCats[index] = formData;
        }
        setCats(newCats);
        setShowForm(false);
    }
    
    let filteredCats = [...cats];
    const [searchTerm,setSearchTerm]=useState("");
    const ChangeFilter = (val)=>{
        setSearchTerm(val);
    }
    filteredCats = filteredCats.filter(cat => cat.name.includes(searchTerm));
    
    const [sortOrder,setSortOrder]=useState("asc");
    filteredCats = filteredCats.sort(
        (a,b)=>
            sortOrder==="asc"?
                a.name.localeCompare(b.name):
                b.name.localeCompare(a.name)
    );
    
    const [itemToEdit,setItemToEdit]=useState({id:-1,name:'',Color:''});
    const sendEditData = (item,index)=>{
        item.id = index;
        setItemToEdit(item);
        setShowForm(true);
    }

    return (
        <>
            {showForm && <CategoryForm addMaterial={addCateg} initData={itemToEdit} hideForm={hideForm}/>}
            <h1>קטגוריות
                <button onClick={()=>showAddForm()} >
                    הוספה
                </button>
            </h1>
            <div>
                <input type="text" value={searchTerm} onChange={(e)=>ChangeFilter(e.target.value)} />
            </div>
            <div>
                {(sortOrder==="desc") && <button onClick={() => setSortOrder("asc")}>
                    סדר עולה
                </button>}
                {(sortOrder==="asc") && <button onClick={() => setSortOrder("desc")}>
                    סדר יורד
                </button>}
            </div>
            <table style={{width:"100%",textAlign:"center",fontWeight:"bold"}}>
                <thead>
                <tr>
                    <th></th>
                    <th>שם</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                    {filteredCats.map((cat,index)=>
                        <tr style={{backgroundColor:`${cat.Color}`}}>
                            <td>
                                <button onClick={()=>sendEditData(cat,index)}>
                                    עריכה
                                </button>
                            </td>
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