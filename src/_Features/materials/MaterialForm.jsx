import React, {useState} from 'react';
import styles from './MaterialForm.module.css'

function MaterialForm({addMaterial}) {
    const [formData, setFormData] = useState({name:''  ,Qty:''});
    const handleChange = (name,val) => {
        let newForm = {...formData};
        newForm[name] = val;
        setFormData(newForm);
    }
    const sendForm = () => {
        addMaterial(formData);
        setFormData({name:''  ,Qty:''});
    }
    return (
        <>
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