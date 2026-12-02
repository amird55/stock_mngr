import React, {useEffect, useState} from 'react';
import materials from "./MaterialData.js";
import MaterialsTable from "./MaterialsTable.jsx";
import MaterialsGrid from "./MaterialsGrid.jsx";
import ViewModeChooser from "./ViewModeChooser.jsx";
import MaterialForm from "./MaterialForm.jsx";

function MaterialsList() {
    const [showForm, setShowForm] = useState(false);
    
    const [mData,setMData]=useState([]);
    useEffect(()=>{
        setMData([...materials , {name:'מלח'  ,Qty:4}]);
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
    const [itemToEdit,setItemToEdit]=useState({id:-1, name:''  ,Qty:''});
    const sendEditData = (item,index)=>{
        item.id = index;
        setItemToEdit(item);
        setShowForm(true);
    }
    const showAddForm = () => {
        setItemToEdit({id:-1, name:''  ,Qty:''});
        setShowForm(true);
    }
    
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
            {showForm && <MaterialForm addMaterial={addMaterial} MaterialData={itemToEdit}/>}
            <ViewModeChooser 
                isTableView={isTableView}
                ToggleFunc={ToggleView}
                />
            <button onClick={()=>showAddForm()} >
                הוספת פריט
            </button>
            {!isTableView && <MaterialsGrid mData={mData}  deleteFunc={deleteMaterial} />}
            { isTableView && <MaterialsTable mData={mData} editFunc={sendEditData} deleteFunc={deleteMaterial} />}
        </>
    );
}

export default MaterialsList;