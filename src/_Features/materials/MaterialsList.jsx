import React, {useEffect, useState} from 'react';
import materials from "./MaterialData.js";
import MaterialsTable from "./MaterialsTable.jsx";
import MaterialsGrid from "./MaterialsGrid.jsx";
import ViewModeChooser from "./ViewModeChooser.jsx";
import MaterialForm from "./MaterialForm.jsx";
import CategData from "../Categories/CategData.js";
import {BiSolidFileTxt} from "react-icons/bi";

function MaterialsList() {
    const [showForm, setShowForm] = useState(false);
    
    const [mData,setMData]=useState([]);
    useEffect(()=>{
        setMData([...materials , {name:'מלח'  ,Categ:-1,Qty:4}]);
    },[])
    const addMaterial = (formData)=>{
        let newMaterial = [...mData];
        let index=formData.id ?? -1;
        if (index <  0) {
            newMaterial.push(formData);
        } else {
            newMaterial[index] = formData;
        }
        setMData(newMaterial);
        setShowForm(false);
    }
    const [itemToEdit,setItemToEdit]=useState({id:-1, name:''  ,Categ:-1,Qty:''});
    const sendEditData = (item,index)=>{
        item.id = index;
        setItemToEdit(item);
        setShowForm(true);
    }
    const showAddForm = () => {
        setItemToEdit({id:-1, name:''  ,Qty:''});
        setShowForm(true);
    }

    let filteredData = [...mData];
    const [searchTerm,setSearchTerm]=useState({txt:"",ctg:-1,MaxQtty:0});
    const ChangeFilter = (param,val)=>{
        let newTerm={...searchTerm};
        newTerm[param]=val;
        setSearchTerm(newTerm);
    }
    filteredData = filteredData.filter(item => {
        return (
            (item.name.includes(searchTerm.txt))
            &&
            ((searchTerm.ctg<0)||(item.Categ == searchTerm.ctg))
            &&
            ((searchTerm.MaxQtty <= 0)||((item.Qty<=searchTerm.MaxQtty)))
        )
    });

    let initVal=localStorage.getItem('viewMode');
    initVal=initVal? JSON.parse(initVal):true;
    const [isTableView, setIsTableView] = useState(initVal);
    const ToggleView = () => {
        localStorage.setItem('viewMode', JSON.stringify(!isTableView));
        setIsTableView(!isTableView);
    }
    
    const deleteMaterial = (row)=>{
        let newState=[...mData]
        newState.splice(row,1);
        setMData(newState);
    }
    return (
        <>
            <h1>
                רשימת חומרים
            </h1>
            <div>
                ביטוי:
                <input type="text" value={searchTerm.txt} onChange={(e)=>ChangeFilter("txt", e.target.value)} />
                <select value={searchTerm.ctg} onChange={(e)=>ChangeFilter("ctg" ,e.target.value)} >
                    <option value="-1">הצגת הכל</option>
                    {CategData.map((item,idx)=>(<option value={idx}>{item.name}</option>))}
                </select>
                כמות מקסימלית:
                <input type="number" value={searchTerm.MaxQtty} onChange={(e)=>ChangeFilter("MaxQtty", e.target.value)} />
            </div>
                
            {showForm && <MaterialForm addMaterial={addMaterial} MaterialData={itemToEdit}/>}
            <ViewModeChooser 
                isTableView={isTableView}
                ToggleFunc={ToggleView}
                />
            <button onClick={()=>showAddForm()} >
                הוספת פריט
            </button>
            {!isTableView && <MaterialsGrid mData={filteredData}  deleteFunc={deleteMaterial} />}
            { isTableView && <MaterialsTable mData={filteredData} editFunc={sendEditData} deleteFunc={deleteMaterial} />}
        </>
    );
}

export default MaterialsList;