import React, {useEffect, useState} from 'react';
import styles from './MaterialForm.module.css'

function MaterialForm({addMaterial,MaterialData}) {
    const [formData, setFormData] = useState({id:-1, name:''  ,Qty:''});
    const handleChange = (name,val) => {
        let newForm = {...formData};
        newForm[name] = val;
        setFormData(newForm);
    }
    const sendForm = () => {
        addMaterial(formData);
        setFormData({id:-1, name:''  ,Qty:''});
    }
    useEffect(() => {
        setFormData(MaterialData);
    },[MaterialData])
    
    return (
        <>
            <h2>
                {formData.id <0 ? "הוספת פריט" : "עריכת פריט"}
            </h2>
            <div>
                <label className={styles.w100} >שם החומר</label>
                <input value={formData.name} placeholder="שם" onChange={(e) => handleChange("name" ,e.target.value)} />
            </div>
            <div>
                <label className={styles.w100} >כמות</label>
                <input value={formData.Qty} onChange={(e) => handleChange("Qty" ,e.target.value)}  />
            </div>
            <div>
                <label htmlFor=""></label>
                <button onClick={()=>{sendForm()}}>שמירה</button>
            </div>
        </>
    );
}

export default MaterialForm;